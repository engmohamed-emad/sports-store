import React from 'react';
import Image from 'next/image';
function Product({ item }) {
    return (
        <div key={item.id} className="bg-gray-900 rounded-xl shadow-lg border border-gray-700 p-6 flex flex-col items-center">
                    <Image
                            width={300}
                            height={300}
                            quality={100}
                            src={item.image}
                            alt={item.name}
                            className="w-72 h-72 object-cover rounded-lg mb-4 border border-gray-800"
                        />
                        <h2 className="text-2xl font-bold text-gray-100 mb-2 text-center">{item.name}</h2>
                        <p className="text-gray-300 text-center mb-2">{item.description}</p>
                        <span className="text-emerald-400 font-semibold text-lg mb-4">${item.price}</span>
                        <button
                            className="
                                bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg
                                transition-all duration-200
                                hover:bg-emerald-700 hover:shadow-lg
                                active:bg-emerald-800 active:scale-95
                                focus:outline-none
                            "
                        >
                            Buy Now
                        </button>
                    </div>
    );
}

export default Product;
