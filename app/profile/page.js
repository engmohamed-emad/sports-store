"use client";
import React, { useState } from 'react';

export default function ProfilePage() {
    const [form, setForm] = useState({
        name: '',
        age: '',
        photo: null,
        address: '',
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
    };

    return (
        <div className="bg-black min-h-screen flex items-center justify-center">
            <form
                className="bg-gray-900 p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-6 border border-gray-700"
                onSubmit={handleSubmit}
            >
                <h1 className="text-3xl font-bold text-gray-100 mb-2 text-center">Profile</h1>
                <div className="flex flex-col gap-2">
                    <label className="text-gray-200 font-semibold" htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        required
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-gray-200 font-semibold" htmlFor="age">Age</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        required
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-gray-200 font-semibold" htmlFor="photo">Photo</label>
                    <input
                        type="file"
                        id="photo"
                        name="photo"
                        accept="image/*"
                        onChange={handleChange}
                        className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600 file:text-gray-100 file:bg-gray-700 file:border-none"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-gray-200 font-semibold" htmlFor="address">Address</label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="bg-gray-800 text-gray-100 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-gray-800 text-gray-100 font-bold py-2 rounded-lg mt-4 transition-all hover:bg-gray-700 hover:shadow-lg active:bg-gray-600"
                >
                    Save Profile
                </button>
            </form>
        </div>
    );
}
