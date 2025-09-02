"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { FaBoxOpen, FaUser, FaCog, FaBars, FaTimes } from 'react-icons/fa';

const sidebarItems = [
    { name: 'Products', href: '/products', icon: <FaBoxOpen /> },
    { name: 'Profile', href: '/profile', icon: <FaUser /> },
    { name: 'Settings', href: '/settings', icon: <FaCog /> },
    // ...existing code...
];

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={`
                h-screen
                ${collapsed ? 'w-20 p-2' : 'w-64 p-6'}
                bg-black border-r border-gray-700 shadow-xl flex flex-col transition-all duration-300
                relative
            `}
        >
            <button
                className="
                    absolute top-6 right-4 bg-gray-900 text-gray-100 p-3 rounded-full shadow-lg
                    hover:bg-gray-800 transition-all duration-200
                    z-20 text-xl
                "
                onClick={() => setCollapsed(prev => !prev)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
                {collapsed ? <FaBars /> : <FaTimes />}
            </button>
            <div className={collapsed ? "mt-16" : "mt-1"}>
                <h2 className={`text-3xl font-bold text-gray-100 mb-8 select-none transition-all duration-300`}>
                    {collapsed ? '' : 'Sidebar'}
                </h2>
                <nav className="flex flex-col gap-4">
                    {sidebarItems.map(item => (
                        <Link key={item.name} href={item.href}>
                            <span
                                className={`
                                    flex items-center
                                    ${collapsed ? 'justify-center' : 'gap-3'}
                                    block px-4 py-2 rounded-lg
                                    text-lg font-semibold text-gray-100
                                    bg-gray-900
                                    transition-all duration-200
                                    hover:bg-gray-800 hover:text-white hover:shadow-lg hover:shadow-gray-300/30
                                    active:bg-gray-700 active:text-white active:shadow-inner
                                    cursor-pointer select-none
                                `}
                            >
                                {item.icon}
                                {!collapsed && <span>{item.name}</span>}
                            </span>
                        </Link>
                    ))}
                </nav>
            </div>
        </aside>
    );
}

export default Sidebar;
