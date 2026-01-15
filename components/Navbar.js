"use client";
import React from 'react'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn, signOut, useSession } from 'next-auth/react';


import { useState } from 'react';
const Navbar = () => {
  const { data: session } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
















  const router = useRouter();
  const LogOut = async () => {
    const a = await signOut();
    if (a) {
      router.push("/");
    }
  }

  return (
    <div className=" flex bg-blue-950 text-white p-4 justify-between align-center">
      <h1 className='font-bold text-xl'>Get Me Chai</h1>
      <nav>
        <ul className="flex space-x-4">
          <li className='hover:scale-110'><Link href={"/"}>Home</Link></li>
          <li className='hover:scale-110'><Link href={"/about"}>About</Link></li>

          {session ? <div className="relative">
             <button id="dropdownDefaultButton" onBlur={() => {setTimeout(() => setDropdownOpen(false), 100)}} onClick={() => setDropdownOpen(!dropdownOpen)} data-dropdown-toggle="dropdown" className="flex items-center justify-center hover:scale-105" type="button">  Welcome{session.user.email}<svg className="w-2.5 h-2.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m0.5 1 4 4 4-4"/>
          </svg>
          </button>

          <div id="dropdown" className={`z-15 ${dropdownOpen ? '' : 'hidden'} absolute    my-4 left-[125px] bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700`}>
              <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
                <li>
                  <Link href= {"/dashboard"} className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white   hover:scale-105" >Dashboard</Link>
                </li>
                <li>
                  <Link href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Settings</Link>
                </li>
                <li>
                  <Link href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Earnings</Link>
                </li>
                <li>
                  <Link href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Sign out</Link>
                </li>
              </ul>
          </div>
          </div> : null}

          {session ? null : <li className='hover:scale-110'><Link href={"/login"}>Login</Link></li>}
          {!session ? null : <li className='hover:scale-110' onClick={() => LogOut()}>Logout</li>}
        </ul>
      </nav>
    </div> 
  )
}

export default Navbar;
