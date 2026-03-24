import logo from "/michaela.png";

function Logo() {
  return (
    <div className="w-9 h-9 rounded-xl flex items-center justify-center">
      <img src={logo} alt="MVentory Logo" className="w-9 h-9 object-contain" />
    </div>
  );
}

export default Logo;