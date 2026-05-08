function Navbar() {
  return (
    <section className="navbar-section flex gap-4 md:gap-0 items-start md:items-center  justify-between flex-wrap md:flex-row ">
      <span className="logo bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl ">
        A
      </span>
      <div className="flex items-center justify-center gap-8 ">
        <span className="text-gray-600 flex items-center justify-center gap-2 cursor-pointer hover:text-blue-500 ">
          <img src="/assets/home-icon.svg" alt="" />
          <span>Home</span>
        </span>

        <span className="text-gray-600 flex items-center justify-center gap-2 cursor-pointer hover:text-blue-500">
          <img src="/assets/user-icon.svg" alt="" />
          <span>About Me</span>
        </span>
        <span className="text-gray-600 flex items-center justify-center gap-2 cursor-pointer hover:text-blue-500">
          <img src="/assets/phone-icon.svg" alt="" />
          <span>Contact ME</span>
        </span>
      </div>
    </section>
  );
}
export default Navbar;
