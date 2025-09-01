"use client";
import React, { useState } from 'react';

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        storeName: '',
        storeDescription: '',
        storeLogo: null,
        email: '',
        phone: '',
        address: '',
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    return (
        <div className="bg-black min-h-screen flex items-center justify-center">
            <div className="bg-gray-900 p-8 rounded-xl shadow-lg w-full flex flex-col gap-8 border border-gray-700 mx-8">
                <article className="text-gray-100 mb-4">
                    <h1 className="text-3xl font-bold mb-2">Privacy & Store Settings</h1>
                    <p className="mb-4 text-gray-300">
                        Your privacy is important to us. We ensure your store information and contact details are securely stored and only used for enhancing your experience. You can update your store branding and contact information below. These settings help personalize your store and improve communication with your customers.
                    </p>
                </article>
                <section className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-200 font-semibold" htmlFor="storeName">Store Name</label>
                        <input
                            type="text"
                            id="storeName"
                            name="storeName"
                            value={settings.storeName}
                            onChange={handleChange}
                            className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-200 font-semibold" htmlFor="storeDescription">Store Description</label>
                        <textarea
                            id="storeDescription"
                            name="storeDescription"
                            value={settings.storeDescription}
                            onChange={handleChange}
                            className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                            rows={3}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-200 font-semibold" htmlFor="storeLogo">Store Logo</label>
                        <input
                            type="file"
                            id="storeLogo"
                            name="storeLogo"
                            accept="image/*"
                            onChange={handleChange}
                            className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600 file:text-gray-100 file:bg-gray-700 file:border-none"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-200 font-semibold" htmlFor="email">Contact Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={settings.email}
                            onChange={handleChange}
                            className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-200 font-semibold" htmlFor="phone">Contact Phone</label>
                        <input
                            type="text"
                            id="phone"
                            name="phone"
                            value={settings.phone}
                            onChange={handleChange}
                            className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-200 font-semibold" htmlFor="address">Contact Address</label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={settings.address}
                            onChange={handleChange}
                            className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}
