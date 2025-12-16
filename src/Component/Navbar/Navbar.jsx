import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";

const navItems = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
  let [open, setOpen] = useState(false);

  let links = navItems.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));

  return (
    <nav className="flex justify-between items-center container mx-auto py-5">
      <div className="flex items-center">
        <div
          onClick={() => setOpen(!open)}
          className="cursor-pointer hover:transition duration-300"
        >
          {open ? (
            <X className="md:hidden"></X>
          ) : (
            <Menu className="md:hidden"></Menu>
          )}
        </div>
        <ul className={`md:hidden absolute ${open ? "top-18" : "-top-50"} bg-gray-100 shadow-lg p-3 max-w-full duration-1000`}>
            {links}
        </ul>
        <h3 className="text-xl font-bold ml-3">Navbar</h3>
      </div>
      <ul className="md:flex hidden">{links}</ul>
      <button className="bg-amber-300 px-6 py-3 font-semibold cursor-pointer rounded-lg">
        Sign in
      </button>
    </nav>
  );
};

export default Navbar;
