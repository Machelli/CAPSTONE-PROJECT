import React from "react";

function NavBar () {
    return (
      <div className="flex flex-row justify-evenly item-center text-2xl bg-figmaBg text-white py-4 font-light no-underline border-b border-white/10 p-8 ">
       <a  className=" hover:text-orange-300 cursor-pointer transiton-colors duration-300"  href="#">Home</a>
       <a className=" hover:text-orange-300 cursor-pointer transiton-colors duration-300" href="#">Movies</a>
      </div>
     );
}

export default NavBar ;