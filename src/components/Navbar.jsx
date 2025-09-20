import { Search, User, UserCircle2 } from 'lucide-react';
import React from 'react';

const Navbar = () => {
    return (
      <div className="flex items-center justify-between py-10 px-12 w-full h-24">
        <div className="relative items-center justify-center flex">
          <Search className="absolute right-0 p-1 text-center" />
          <input
            type="text"
            placeholder="Search"
            className=" border border-gray-300 rounded-lg w-2xl p-1"
          />
        </div>
        <div className='flex border p-1 px-2'>
            <h1>John Doe</h1>
            <UserCircle2/>
        </div>
      </div>
    );
}

export default Navbar;
