import React from 'react';
import Link from 'next/link';
import { FaHome, FaInfoCircle } from 'react-icons/fa';

function Header() {
    return (
        <div className="w-full flex justify-between items-center px-8 py-4 bg-black border-b border-gray-700">
            <Link href="/">
                <h2
                    className="
                        flex items-center gap-3
                        text-4xl font-extrabold text-gray-100
                        bg-gray-900 px-4 py-2 rounded-lg
                        transition-all duration-200
                        hover:bg-gray-800 hover:text-white hover:shadow-lg hover:shadow-gray-300/30
                        active:bg-gray-700 active:text-white active:shadow-inner
                        cursor-pointer select-none
                    "
                >
                    <FaHome />
                    Home
                </h2>
            </Link>
            <Link href="/about">
                <h2
                    className="
                        flex items-center gap-3
                        text-4xl font-extrabold text-gray-100
                        bg-gray-900 px-4 py-2 rounded-lg
                        transition-all duration-200
                        hover:bg-gray-800 hover:text-white hover:shadow-lg hover:shadow-gray-300/30
                        active:bg-gray-700 active:text-white active:shadow-inner
                        cursor-pointer select-none
                    "
                >
                    <FaInfoCircle />
                    About
                </h2>
            </Link>
        </div>
    );
}

export default Header;
