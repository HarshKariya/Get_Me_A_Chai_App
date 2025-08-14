"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false);

  return (
    <nav className="bg-gray-900 text-white flex flex-col md:flex-row md:justify-between md:items-center px-4 py-3 md:py-0">
      {/* Logo */}
      <Link
        className="logo font-bold text-lg flex items-center gap-2 justify-center md:justify-start"
        href="/"
      >
        <img className="invertImg" src="/tea.gif" width={44} alt="Tea Logo" />
        <span>GetMeAChai</span>
      </Link>

      {/* Right Section */}
      <div className="relative flex flex-col md:flex-row md:items-center gap-3 mt-3 md:mt-0">
        {session && (
          <>
            {/* Dropdown Toggle */}
            <button
              onClick={() => setshowdropdown(!showdropdown)}
              id="dropdownDefaultButton"
              className="flex items-center justify-center gap-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2 cursor-pointer"
              type="button"
            >
              Welcome {session.user.email}
              <svg
                className={`w-2.5 h-2.5 transition-transform duration-200 ${
                  showdropdown ? "rotate-180" : ""
                }`}
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 4 4 4-4"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showdropdown && (
              <div
                id="dropdown"
                className="absolute md:left-auto md:right-0 top-12 md:top-[110%] bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700"
              >
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <Link
                      href="/dashboard"
                      onClick={() => setshowdropdown(false)}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/${session.user.name}`}
                      onClick={() => setshowdropdown(false)}
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
                    >
                      Your Page
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        setshowdropdown(false);
                        signOut();
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
                    >
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </>
        )}

        {/* Logout Button */}
        {session && (
          <button
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer"
            onClick={() => signOut()}
          >
            Logout
          </button>
        )}

        {/* Login Button */}
        {!session && (
          <Link href="/Login">
            <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
