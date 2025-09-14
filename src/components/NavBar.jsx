import React from 'react'
import { Home, Wrench, Info, Code } from "lucide-react";

export const navItems = [
  {
    name: "Home",
    path: "/",
    icon: Home, // <Home className="w-5 h-5" />
  },
  {
    name: "Services",
    path: "/services",
    icon: Wrench, // <Wrench className="w-5 h-5" />
  },
  {
    name: "About",
    path: "/about",
    icon: Info, // <Info className="w-5 h-5" />
  },
  {
    name: "Logo",
    path: "/",
    icon: Code, // Replace with your brand logo or <img />
  },
];


export const NavBar = () => {
  return (
    <>
    {/* logo section */}
    <div className='text-2xl flex items-center gap-2
     font-bold py-8'> 
      logo
      <p>Name</p> 
      <p className='text-red-300'>lastname</p>
    </div>
    {/* Menu Sections */}
    {/* auth and button section */}
    {/* Mobile menu section */}
    </>
  )
}
