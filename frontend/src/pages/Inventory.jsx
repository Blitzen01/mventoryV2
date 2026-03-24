import React, { useEffect, useState } from "react";
import Sidebar from "../api/sidebar.jsx";
import {
  FiEdit3,
  FiUserPlus,
  FiZap,
  FiSearch,
  FiPlus,
  FiChevronRight,
  FiArchive,
  FiFilePlus, // For the ZIP button
} from "react-icons/fi";
import { FaBarcode } from "react-icons/fa"; // Use Fa instead of Fi for Barcode
import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";

import {
  AddAssetModal,
  AllocateModal,
  DamageModal,
  EditModal,
} from "../components/overlays/InventoryModals.jsx";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import JSZip from "jszip";

const mockData = [
  {
    id: 1,
    asset_id: "SYSTMNT-9",
    item_name: "AMD Ryzen 5 5500 (Tray)",
    brand: "AMD",
    model: "Ryzen 5 5500 (Tray)",
    category_name: "COMPUTER SETS",
    assigned_to: "PURCHASING | MAAM MARICHEL",
    condition_status: "NEW",
    status: "DEPLOYED",
    serial: "N/A",
    qty: 1,
    cost: 24055,
    specs: "CPU: Ryzen 5 5500 RAM: 8GB HIKSEMI MOTHERBOARD: Gigabyte A520M-K STORAGE: 512GB SSD GPU: Biostar GT730 2GB PSU: 550W OS: Windows 10",
    remarks: "Allocated from 'EDD' to 'Purchasing | Maam Marichel' by deguzman.",
  },
];

const Inventory = () => {
  const [assets, setAssets] = useState(mockData);
  const [selectedIds, setSelectedIds] = useState([]);
  const [expandedRows, setExpandedRows] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isZipping, setIsZipping] = useState(false);

  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showAllocate, setShowAllocate] = useState(false);
  const [showDamage, setShowDamage] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    fetch("http://localhost/api/inventory.php")
      .then((res) => res.json())
      .then((data) => data && data.length > 0 && setAssets(data))
      .catch(() => console.warn("Using mock data, server unreachable."));
  }, []);

  // --- Barcode Logic ---
  const saveBarcode = async (assetId) => {
    const url = `https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(assetId)}&scale=4&includetext&backgroundcolor=ffffff`;
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      saveAs(blob, `Barcode-${assetId}.png`);
    } catch (e) { alert("Download failed"); }
  };

  const downloadAllBarcodes = async () => {
    if (!assets.length) return alert("No assets found.");
    setIsZipping(true);
    const zip = new JSZip();
    const folder = zip.folder("barcodes");

    try {
      await Promise.all(assets.map(async (asset) => {
        const url = `https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(asset.asset_id)}&scale=4&includetext&backgroundcolor=ffffff`;
        const res = await fetch(url);
        const blob = await res.blob();
        folder.file(`Barcode-${asset.asset_id}.png`, blob);
      }));
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, "Inventory_Barcodes.zip");
    } catch {
      alert("Error generating ZIP");
    } finally {
      setIsZipping(false);
    }
  };

  const handleBulkAction = (type) => {
    if (selectedIds.length === 0) return alert("Please select items first.");
    const bulkSelection = assets.filter((a) => selectedIds.includes(a.id));
    setSelectedAsset(bulkSelection);
    if (type === "allocate") setShowAllocate(true);
    if (type === "damage") setShowDamage(true);
  };

  const toggleRow = (id) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const filteredAssets = assets.filter(
    (a) =>
      a.asset_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.item_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(assets.map(({ id, ...rest }) => rest));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "inventory.xlsx");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex">
      <aside className="w-64 bg-[#111827] border-r border-slate-800 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-[#111827] border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold flex items-center gap-2 text-white">
            <FiArchive className="text-cyan-400" /> ASSET INVENTORY
          </h2>
          <div className="flex gap-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search serials, names..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 focus:ring-2 focus:ring-cyan-500/20 outline-none w-72 transition-all"
              />
            </div>
            
            <button
              onClick={downloadAllBarcodes}
              disabled={isZipping}
              className="px-4 py-2 border border-slate-700 text-slate-300 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-slate-800 transition disabled:opacity-50"
            >
              {isZipping ? <div className="animate-spin h-3 w-3 border-2 border-cyan-500 border-t-transparent rounded-full"/> : <FiFilePlus />}
              ZIP BARCODES
            </button>

            <button
              onClick={() => setShowAdd(true)}
              className="px-4 py-2 bg-white text-slate-900 hover:bg-slate-200 rounded-lg text-xs font-bold flex items-center gap-2 transition"
            >
              <FiPlus /> ADD ASSET
            </button>
            <button
              onClick={exportToExcel}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition"
            >
              EXPORT
            </button>
          </div>
        </header>

        <main className="p-8 flex-1 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <div className="flex bg-[#1e293b] border border-slate-700 rounded-xl p-1.5 shadow-sm">
              <button
                onClick={() => handleBulkAction("allocate")}
                className="px-4 py-2 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-lg flex items-center gap-2 transition-colors"
              >
                <FiUserPlus className="text-sm" /> BULK ALLOCATE
              </button>
              <button
                onClick={() => handleBulkAction("damage")}
                className="px-4 py-2 hover:bg-slate-800 text-rose-400 text-xs font-bold rounded-lg flex items-center gap-2 border-l border-slate-700 pl-4 transition-colors"
              >
                <HiOutlineWrenchScrewdriver className="text-sm" /> BULK DAMAGE
              </button>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Selected Items</p>
              <p className="text-xs text-cyan-400 font-mono font-bold">{selectedIds.length}</p>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-700 shadow-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#111827] border-b border-slate-800 text-slate-500 text-[10px] uppercase tracking-widest">
                  <th className="p-4 w-10">
                    <input
                      type="checkbox"
                      className="rounded bg-slate-800 border-slate-600 text-cyan-500 cursor-pointer"
                      checked={filteredAssets.length > 0 && selectedIds.length === filteredAssets.length}
                      onChange={(e) => setSelectedIds(e.target.checked ? filteredAssets.map((a) => a.id) : [])}
                    />
                  </th>
                  <th className="p-4 w-10"></th>
                  <th className="p-4 text-left">Asset ID</th>
                  <th className="p-4 text-left">Item Details</th>
                  <th className="p-4 text-left">Category</th>
                  <th className="p-4 text-left">Assigned To</th>
                  <th className="p-4 text-left">Condition</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredAssets.map((asset) => {
                  const isExpanded = expandedRows.includes(asset.id);
                  return (
                    <React.Fragment key={asset.id}>
                      <tr className={`hover:bg-slate-800/40 transition-colors group ${isExpanded ? 'bg-slate-800/20' : ''}`}>
                        <td className="p-4 text-center">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(asset.id)}
                            onChange={(e) =>
                              setSelectedIds(e.target.checked ? [...selectedIds, asset.id] : selectedIds.filter((i) => i !== asset.id))
                            }
                            className="rounded bg-slate-800 border-slate-600 text-cyan-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4 text-center cursor-pointer text-slate-600 group-hover:text-cyan-400" onClick={() => toggleRow(asset.id)}>
                          <FiChevronRight className={`inline transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
                        </td>
                        <td className="p-4 font-mono text-cyan-400 font-bold">{asset.asset_id}</td>
                        <td className="p-4">
                          <div className="text-white font-medium">{asset.item_name}</div>
                          <div className="text-[10px] text-slate-500 uppercase">{asset.brand} / {asset.model}</div>
                        </td>
                        <td className="p-4 text-[11px] text-slate-400 uppercase">{asset.category_name}</td>
                        <td className="p-4 text-xs font-bold text-slate-300">{asset.assigned_to}</td>
                        <td className="p-4">
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${asset.condition_status === "NEW" ? "text-emerald-400 bg-emerald-500/10" : "text-amber-400 bg-amber-500/10"}`}>
                            {asset.condition_status}
                          </span>
                        </td>
                        <td className="p-4 text-[10px] font-bold text-slate-400 uppercase">{asset.status}</td>
                        <td className="p-4">
                          <div className="flex justify-center gap-1">
                            <button onClick={() => saveBarcode(asset.asset_id)} className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center transition border border-slate-700" title="Download Barcode">
                              <FaBarcode size={12} />
                            </button>
                            <button onClick={() => { setSelectedAsset(asset); setShowEdit(true); }} className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 flex items-center justify-center transition border border-slate-700" title="Edit">
                              <FiEdit3 size={12} />
                            </button>
                            <button onClick={() => { setSelectedAsset(asset); setShowAllocate(true); }} className="w-8 h-8 rounded bg-slate-800 hover:bg-cyan-500/10 text-cyan-500 flex items-center justify-center transition border border-slate-700" title="Allocate">
                              <FiUserPlus size={12} />
                            </button>
                            <button onClick={() => { setSelectedAsset(asset); setShowDamage(true); }} className="w-8 h-8 rounded bg-slate-800 hover:bg-rose-500/10 text-rose-500 flex items-center justify-center transition border border-slate-700" title="Damage">
                              <FiZap size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-slate-900/50">
                          <td colSpan={9} className="p-6 border-l-4 border-cyan-500">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase block mb-1">Technical Info</label>
                                <div className="text-[11px] text-slate-300">Serial: <b className="text-white">{asset.serial}</b></div>
                                <div className="text-[11px] text-slate-300">Qty: <b className="text-white">{asset.qty}</b></div>
                              </div>
                              <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase block mb-1">Finance</label>
                                <div className="text-xs text-emerald-400 font-bold">₱{Number(asset.cost).toLocaleString()}</div>
                              </div>
                              <div className="md:col-span-2">
                                <label className="text-[10px] font-black text-cyan-500 uppercase block mb-1">History & Remarks</label>
                                <div className="text-[11px] text-slate-400 italic bg-slate-950/50 p-2 rounded border border-slate-800">{asset.remarks}</div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Modals remain the same */}
      <AddAssetModal isOpen={showAdd} onClose={() => setShowAdd(false)} categories={[...new Set(assets.map((a) => a.category_name))]} />
      <AllocateModal isOpen={showAllocate} onClose={() => setShowAllocate(false)} asset={selectedAsset} />
      <DamageModal isOpen={showDamage} onClose={() => setShowDamage(false)} asset={selectedAsset} />
      <EditModal isOpen={showEdit} onClose={() => setShowEdit(false)} asset={selectedAsset} categories={[...new Set(assets.map((a) => a.category_name))]} />
    </div>
  );
};

export default Inventory;