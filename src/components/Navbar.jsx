import React from 'react'
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png"

function Navbar() {
  return (
    <>
    <div className="flex w-[90vw] mx-auto justify-between items-center">
            <img src={logo} alt="" className="w-[70px] h-[70px] sm:w-[100px] sm:h-[100px]" />
            <div>
              <div className=" flex gap-3">
                <Link className="border border-neutral-200 px-4 py-2  text-white font-bold rounded-sm " to="/">Home</Link>
                <Link  className="border border-neutral-200 px-4 py-2 text-white font-bold rounded-sm "  to="/trending">Trending</Link>
            <Link className="border border-neutral-200 px-4 py-2 text-white font-bold rounded-sm hidden md:block" to="/bollywood">Bollywood</Link>
            <Link  className="border border-neutral-200 px-4 py-2 text-white font-bold rounded-sm hidden md:block"  to="/hollywood">Hollywood</Link>

            
         </div>
            </div>
          </div>
    
    </>
  )
}

export default Navbar;
