import {
  HiHome,
  HiArchiveBox,
  HiMiniSquares2X2,
  HiUsers,
  HiSignal,
  HiOutlineArrowDownTray,
  HiCog6Tooth,
  HiCheckCircle,
  HiOutlineBars3BottomRight,
  HiMiniXMark,
  HiBell,
  HiMagnifyingGlass,
  HiChevronRight,
  HiArrowLeftCircle,
  HiArrowRightCircle,
} from "react-icons/hi2";

import { useState } from "react";

function App() {
  const [showMenu, setShowMenu] = useState(false);

  function toggleMenu() {
    setShowMenu(!showMenu);
  }

  return (
    <div className="bg-[#141414] min-h-screen ">
      <aside
        className={`bg-[#141414] fixed top-0  w-70 h-full border-r border-gray-800 flex flex-col justify-between transition-all duration-500 lg:left-0 z-50 ${
          showMenu ? "left-0" : "-left-full"
        }`}
      >
        <div>
          {/* Logo */}
          <h1 className="bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% text-2xl  font-bold tracking-[5px] mb-10">
            AdventureGaming
          </h1>
          <ul>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiHome />
                Home
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiArchiveBox />
                Store
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiMiniSquares2X2 />
                Library
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiUsers />
                Friends
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiSignal />
                Live
              </a>
            </li>
          </ul>
        </div>
        <div>
          <ul>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiOutlineArrowDownTray />
                Download
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors"
              >
                <HiCog6Tooth />
                Settings
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-gray-300 flex items-center gap-4 hover:bg-[#232323] py-3 px-4 rounded-xl transition-colors relative"
              >
                <img
                  src="https://img.freepik.com/fotos-premium/hombre-guapo-caucasico-pared-beige-riendo_1368-97190.jpg"
                  className="w-6 h-6 object-cover rounded-full"
                  alt=""
                />
                <HiCheckCircle className="absolute bottom-3 left-8 text-green-600 text-[8px]" />
                Charles Trevor
              </a>
            </li>
          </ul>
        </div>
        {/* Btn menu movile */}
        <button
          className="lg:hidden bg-blue-600 text-white fixed bottom-8 right-6 p-2 text-lg rounded-full z-50"
          onClick={toggleMenu}
        >
          {showMenu ? <HiMiniXMark /> : <HiOutlineBars3BottomRight />}
        </button>
      </aside>
      {/* Header */}
      <header className="bg-[#141414] fixed lg:pl-[300px] w-full flex flex-col md:flex-row justify-between items-center gap-4 p-8 z-40">
        <nav className="flex items-center gap-4 order-1 lg:order-none">
          <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-full">
            Discover
          </a>
          <a href="#" className=" text-gray-500 px-4 py-2 rounded-full">
            Browse
          </a>
          <a href="#" className=" text-gray-500 px-4 py-2 rounded-full">
            Whislist
          </a>
        </nav>
        <ul className="flex items-center gap-4">
          <li>
            <a href="#" className="text-gray-500 text-lg">
              <HiBell />
            </a>
          </li>
          <li>
            <form action="" className="relative">
              <HiMagnifyingGlass className="text-gray-500 absolute top-3 left-2" />
              <input
                type="text"
                className="bg-[#232323] outline-none text-gray-300 rounded-full py-2 pl-8 pr-4 w-full"
                placeholder="Search"
              />
            </form>
          </li>
        </ul>
      </header>
      {/* Content */}
      <main className="lg:pl-[300px] p-8 pt-36">
        {/* Hero */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-2">
          <div className="md:col-span-5 relative">
            <img
              src="https://cdn2.unrealengine.com/13br-evergreens-blue-newsheader-1920x1080-864336340.jpg"
              className="w-full h-[500px] object-cover lg:rounded-tl-xl lg:rounded-bl-xl"
              alt=""
            />
            <h1 className="absolute top-4 left-4 text-3xl text-white font-bold ">
              Fortnite
            </h1>
            <div className="absolute left-0 bottom-0 p-8 max-w-xl">
              <p className="text-gray-200">Update</p>
              <h2 className="text-4xl text-white font-extrabold mb-4">
                The hunt is on in Fortnite Chapter 2 - Season 5: Zero Point
              </h2>
              <button className="bg-blue-600 text-white py-4 px-6 rounded-xl flex items-center gap-2 text-lg group">
                Play for free{" "}
                <HiChevronRight className="group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
          {/* Games */}
          <div className="col-span-1 w-full h-[500px] bg-[#232323] lg:rounded-tr-xl lg:rounded-br-xl">
            <ul className="p-4 flex flex-col gap-6 h-full overflow-y-scroll over ">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-4 text-white text-lg"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSLSKl-ap5pIG6sB4agOPKKufCW_Us1e1raA&s"
                    alt=""
                    className="w-20 h-full object-cover "
                  />
                  <span className="md:hidden lg:block">Fortnite</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-4 text-white text-lg"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRMU_RtDn3VYV5sgCILCXornaHguWIV1XBA&s"
                    alt=""
                    className="w-20 h-full object-cover "
                  />
                  <span className="md:hidden lg:block">Rocket League</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-4 text-white text-lg"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOZXa3in1XbpZzqPBUQcBVTJ3xgoSvFdqC4Q&s"
                    alt=""
                    className="w-20 h-full object-cover "
                  />
                  <span className="md:hidden lg:block">The Escapist 2</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-4 text-white text-lg"
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTChsgsQENeY9Sn_NT6Oc09j27EYgtXBvvI0Q&s"
                    alt=""
                    className="w-20 h-full object-cover "
                  />
                  <span className="md:hidden lg:block">The Long Dark</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* Slide videogames */}
        <div className="mt-10 mb-6 flex justify-between items-center">
          <h5 className="text-gray-300 text-2xl">Ganes on sale</h5>
          <div className="text-gray-400 text-3xl flex items-center gap-4">
            <HiArrowLeftCircle className="cursor-pointer" />
            <HiArrowRightCircle className="cursor-pointer text-white" />
          </div>
        </div>
        {/* Videogames */}
        <div className="grid grid-cols-1 lg:grid-cols-5 ">
          <div className="p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvnEkTIoOSIo0WoPOa7VKYFXUnHKRHGHjsuA&s"
              alt=""
              className="w-full h-80 object-cover rounded-xl mb-2"
            />
            <h3 className="text-gray-300 text-lg">Valheim</h3>
            <p className="text-gray-500 mb-3">Action games</p>
            <span className="text-white">$8.15</span>
          </div>
          <div className="p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHwOeFBM4NybCOZsuGTW2EBGqcxnAPKqOkcARDazah8tfM4HVBkHDTHG6QYH5BfpQfZZY&usqp=CAU"
              alt=""
              className="w-full h-80 object-cover rounded-xl mb-2"
            />
            <h3 className="text-gray-300 text-lg">Bioshock</h3>
            <p className="text-gray-500 mb-3">Action, RPG</p>
            <div className="flex items-center gap-2">
              <span className="bg-green-300 p-1 text-green-800 rounded-lg">
                -80%
              </span>
              <span className="text-gray-500">$50</span>
              <span className="text-white">$8.15</span>
            </div>
          </div>
          <div className="p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL55nZmvOQqoVQg4CDrr0-cGzbVSHte6uYa-IDkztdv8ud_k2MFv2jwL757uMoDuWh_Ks&usqp=CAU"
              alt=""
              className="w-full h-80 object-cover rounded-xl mb-2"
            />
            <h3 className="text-gray-300 text-lg">Unravel Two</h3>
            <p className="text-gray-500 mb-3">Adventure games</p>
            <span className="text-white">$20.38</span>
          </div>
          <div className="p-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3eOVYoLzL_e1DERIBkbqdWsvMm2vjaMAfJQ&s"
              alt=""
              className="w-full h-80 object-cover rounded-xl mb-2"
            />
            <h3 className="text-gray-300 text-lg">Tick Tock: A tale for two </h3>
            <p className="text-gray-500 mb-3">Indies games</p>
            <div className="flex items-center gap-2">
              <span className="bg-green-300 p-1 text-green-800 rounded-lg">
                -60%
              </span>
              <span className="text-gray-500">$3.47</span>
              <span className="text-white">$1.39</span>
            </div>
          </div>
          <div className="p-4">
            <img
              src="https://store-images.s-microsoft.com/image/apps.44541.13737326934102220.6c14eca7-7b5f-4c5b-a6ca-314f2012bd77.040e204f-d4d9-4777-a28d-9911df261118?w=400&h=600"
              alt=""
              className="w-full h-80 object-cover rounded-xl mb-2"
            />
            <h3 className="text-gray-300 text-lg">Hitman 3</h3>
            <p className="text-gray-500 mb-3">Action games</p>
            <span className="text-white">$23.99</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
