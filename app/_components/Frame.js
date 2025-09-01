import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

function Frame ({ children }) {
    return (
        <div className="h-screen flex flex-col">
            <div className="flex justify-center items-center">
                <Header />
            </div>
            <div className="flex flex-1">
                <Sidebar />
                <div className="flex-1 p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Frame;
