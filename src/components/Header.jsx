const Header = () => {
  return (
    <div
      onClick={() => window.scrollTo(0, 0)}
      className="bg-[#39445A] fixed py-4 pt-5 w-full text-center shadow-b z-100 cursor-pointer"
    >
      <h1 className="text-white text-4xl tracking-wider font-nova">
        🎬 ENTERTAINMENT HUB 🎥
      </h1>
    </div>
  );
};

export default Header;
