import React from "react";
import { FiUserPlus, FiZap, FiEdit3, FiPlusCircle, FiRepeat, FiCheckCircle, FiLayers } from "react-icons/fi";

const ModalBase = ({ isOpen, onClose, title, children, icon: Icon, colorClass = "text-cyan-400", maxWidth = "max-w-md" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300" onClick={onClose} />
      <div className={`relative bg-[#1e293b] border border-slate-700 w-full ${maxWidth} rounded-xl shadow-2xl overflow-hidden animate-pop-out`}>
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h6 className={`text-[11px] font-black uppercase tracking-widest flex items-center gap-2 ${colorClass}`}>
            {Icon && <Icon size={14} />} {title}
          </h6>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

// --- 1. Add Asset Modal (Full Version) ---
export const AddAssetModal = ({ isOpen, onClose, categories }) => {
  const [showSpecs, setShowSpecs] = React.useState(false);

  const applyPcTemplate = () => {
    const field = document.getElementById('specsField');
    if (field) {
      field.value = "CPU: \nRAM: \nMOTHERBOARD: \nSTORAGE: \nGPU: \nPSU: \nOS: ";
      field.focus();
    }
  };

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="Add Hardware Assets" icon={FiPlusCircle} maxWidth="max-w-4xl">
      <form action="../src/php_script/process_add_item.php" method="POST" className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Row 1: Prefix, Qty, Category */}
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Asset ID Prefix</label>
            <input name="id_prefix" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none" placeholder="e.g. LAPTOP" required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Qty</label>
            <input type="number" name="bulk_qty" defaultValue="1" min="1" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none" required />
          </div>
          <div className="md:col-span-6">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category</label>
            <select name="category_id" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-cyan-500">
              {categories?.map((cat, idx) => (
                <option key={cat.id || idx} value={cat.id || cat}>
                  {cat.name || cat}
                </option>
              ))}
            </select>
          </div>

          {/* Row 2: Brand, Model, Serial */}
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Brand</label>
            <input name="brand" type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-cyan-500" required />
          </div>
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Model</label>
            <input name="model" type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-cyan-500" />
          </div>
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Serial Number</label>
            <input name="serial_number" type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-cyan-500" placeholder="Optional for bulk" />
          </div>

          {/* Row 3: Item Name + Specs Toggle */}
          <div className="md:col-span-12">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Item Name</label>
            <div className="flex gap-2">
              <input name="item_name" className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none" placeholder="e.g. Dell Workstation Set" required />
              <button type="button" onClick={() => setShowSpecs(!showSpecs)} className="px-3 py-2 bg-slate-800 border border-slate-700 rounded text-[10px] font-bold text-rose-400 hover:bg-rose-500/10 transition-all uppercase">
                {showSpecs ? 'Hide Specs' : 'Show Specs'}
              </button>
            </div>
          </div>

          {/* Specifications (Collapsible) */}
          {showSpecs && (
            <div className="md:col-span-12 animate-in slide-in-from-top-2 duration-200">
              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-bold text-rose-400 uppercase">Hardware Details</label>
                  <button type="button" onClick={applyPcTemplate} className="text-[9px] text-cyan-400 hover:underline uppercase font-bold">Apply PC Template</button>
                </div>
                <textarea id="specsField" name="specs" rows="4" className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-xs text-slate-300 font-mono outline-none focus:border-rose-500" />
              </div>
            </div>
          )}

          {/* Row 4: Location, Condition, Status */}
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Location / User</label>
            <input name="assigned_to" type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-cyan-500" required />
          </div>
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Condition</label>
            <select name="condition_status" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none">
              <option>New</option>
              <option>Used</option>
              <option>Refurbished</option>
            </select>
          </div>
          <div className="md:col-span-4">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Status</label>
            <select name="status" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none">
              <option>In Stock</option>
              <option>Deployed</option>
            </select>
          </div>

          {/* Row 5: Dates and Costs */}
          <div className="md:col-span-3">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Arrival Date</label>
            <input type="date" name="arrival_date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none" />
          </div>
          <div className="md:col-span-3">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Purchase Date</label>
            <input type="date" name="purchase_date" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none" />
          </div>
          <div className="md:col-span-3">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Unit Cost</label>
            <input type="number" step="0.01" name="cost" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" />
          </div>
          <div className="md:col-span-3">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Warranty Cost</label>
            <input type="number" step="0.01" name="warranty_cost" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none" />
          </div>

          {/* Row 6: Remarks */}
          <div className="md:col-span-12">
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Remarks</label>
            <textarea name="remarks" rows="2" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm text-white outline-none focus:border-cyan-500" />
          </div>
        </div>

        <button type="submit" name="save_bulk" className="w-full mt-6 bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded text-[10px] font-black uppercase tracking-widest transition-all">
          Create Records
        </button>
      </form>
    </ModalBase>
  );
};

// --- 2. Allocate Modal (Supports Single & Bulk) ---
export const AllocateModal = ({ isOpen, onClose, asset }) => {
  const isBulk = Array.isArray(asset);
  const assetIds = isBulk ? asset.map(a => a.id).join(',') : asset?.id;

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title={isBulk ? "Bulk Allocation" : "Asset Allocation"} icon={isBulk ? FiLayers : FiUserPlus}>
      <form action="../src/php_script/process_allocate.php" method="POST" className="p-6">
        <div className="mb-4 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
          <small className="text-slate-500 uppercase font-black text-[9px]">{isBulk ? 'Items Selected:' : 'Target Unit:'}</small>
          {isBulk ? (
            <h5 className="text-md font-bold text-cyan-400 leading-tight">{asset.length} ASSETS SELECTED</h5>
          ) : (
            <>
              <h5 className="text-md font-bold text-white leading-tight">{asset?.item_name}</h5>
              <code className="text-cyan-400 text-[10px] font-mono">{asset?.asset_id}</code>
            </>
          )}
        </div>
        
        <input type="hidden" name="ids" value={assetIds} />
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">New Assigned User / Dept</label>
            <input name="assignee" type="text" required className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:border-cyan-500 outline-none" />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Transfer Date</label>
            <input name="allocation_date" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none" />
          </div>
        </div>
        <button type="submit" className="w-full mt-6 py-3 text-[10px] font-black uppercase bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 transition">Confirm Allocation</button>
      </form>
    </ModalBase>
  );
};

// --- 3. Damage Modal (Supports Single & Bulk) ---
export const DamageModal = ({ isOpen, onClose, asset }) => {
  const isBulk = Array.isArray(asset);
  const assetIds = isBulk ? asset.map(a => a.id).join(',') : asset?.id;

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="Damage Incident Report" icon={FiZap} colorClass="text-rose-500">
      <form action="../src/php_script/process_damage.php" method="POST" className="p-6">
        <div className="mb-4 pb-4 border-b border-slate-800">
          <small className="text-slate-500 uppercase font-black text-[9px]">Reporting For:</small>
          {isBulk ? (
            <h5 className="text-md font-bold text-rose-500 uppercase">{asset.length} SELECTED UNITS</h5>
          ) : (
            <>
              <h5 className="text-md font-bold text-white uppercase italic">{asset?.item_name}</h5>
              <code className="text-rose-500 text-xs font-mono">{asset?.asset_id}</code>
            </>
          )}
        </div>

        <input type="hidden" name="ids" value={assetIds} />
        <div className="space-y-4">
          <div className="flex gap-2">
            <label className="flex-1 cursor-pointer group">
              <input type="radio" name="damage_scope" value="component" className="peer hidden" defaultChecked />
              <div className="text-center py-2 border border-slate-700 rounded text-[9px] font-bold text-slate-500 peer-checked:border-cyan-500 peer-checked:text-cyan-400 transition-all uppercase">Part Only</div>
            </label>
            <label className="flex-1 cursor-pointer group">
              <input type="radio" name="damage_scope" value="entire" className="peer hidden" />
              <div className="text-center py-2 border border-slate-700 rounded text-[9px] font-bold text-slate-500 peer-checked:border-rose-500 peer-checked:text-rose-500 transition-all uppercase">Entire Unit</div>
            </label>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Issue Description</label>
            <textarea name="damage_description" rows="3" required className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:border-rose-500 outline-none" placeholder="Details of the damage..."></textarea>
          </div>
        </div>
        <button type="submit" className="w-full mt-6 py-3 text-[10px] font-black uppercase bg-rose-600 text-white rounded-lg hover:bg-rose-500 transition">Submit Incident</button>
      </form>
    </ModalBase>
  );
};

// --- 4. Edit Modal ---
export const EditModal = ({ isOpen, onClose, asset, categories }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Correction Mode" icon={FiEdit3}>
    <form action="../src/php_script/update_asset.php" method="POST" className="p-6">
      <div className="bg-slate-900/80 p-4 rounded-lg mb-6 border-l-4 border-cyan-500">
        <h5 className="text-md font-bold text-white truncate">{asset?.item_name}</h5>
        <code className="text-[10px] text-slate-400 uppercase">{asset?.asset_id}</code>
      </div>
      <input type="hidden" name="id" value={asset?.id} />
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Item Name</label>
          <input name="item_name" type="text" defaultValue={asset?.item_name} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-cyan-500" />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category</label>
          <select name="category_id" defaultValue={asset?.category_name} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none">
            {categories?.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button type="submit" className="w-full mt-6 py-3 text-[10px] font-black uppercase bg-white text-slate-900 rounded-lg hover:bg-cyan-400 transition-all">Apply Changes</button>
    </form>
  </ModalBase>
);

// --- 5. Reallocate Modal ---
export const ReallocateModal = ({ isOpen, onClose, asset }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Asset Re-allocation" icon={FiRepeat}>
    <form action="../src/php_script/process_reallocation.php" method="POST" className="p-6">
      <div className="bg-slate-900/80 p-4 rounded-lg mb-6 border-l-4 border-slate-500">
        <h5 className="text-md font-bold text-white uppercase">{asset?.asset_id}</h5>
        <span className="text-[10px] text-cyan-400 font-bold px-2 py-0.5 bg-cyan-400/10 rounded">CURRENT: {asset?.assigned_to}</span>
      </div>
      <input type="hidden" name="asset_id" value={asset?.asset_id} />
      <div className="space-y-4">
        <input name="new_assignee" type="text" required className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-cyan-500" placeholder="New Destination..." />
        <textarea name="remarks" rows="2" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none" placeholder="Optional Transfer Notes..."></textarea>
      </div>
      <button type="submit" className="w-full mt-6 py-3 text-[10px] font-black uppercase bg-white text-slate-900 rounded-lg hover:bg-cyan-400 transition-all">Confirm Transfer</button>
    </form>
  </ModalBase>
);

// --- 6. Resolve Modal ---
export const ResolveModal = ({ isOpen, onClose, asset }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Resolve Asset Issue" icon={FiCheckCircle} colorClass="text-emerald-400">
    <form action="../src/php_script/resolve_damage.php" method="POST" className="p-6">
      <p className="text-xs text-slate-400 mb-4 text-center">Updating status for: <strong className="text-white">{asset?.item_name}</strong></p>
      <input type="hidden" name="id" value={asset?.id} />
      <div className="space-y-4">
        <select name="new_status" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none">
          <option value="GOOD">GOOD (Fixed / Returned to Stock)</option>
          <option value="REPAIR">REPAIR (Still in maintenance)</option>
          <option value="DISPOSAL">DISPOSAL (Final Write-off)</option>
        </select>
      </div>
      <button type="submit" className="w-full mt-6 py-3 text-[10px] font-black uppercase bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition">Update Status</button>
    </form>
  </ModalBase>
);