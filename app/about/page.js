export default function AboutPage() {
    return (
        <div className="bg-black min-h-screen flex items-center justify-center px-0">
            <article className="bg-gray-900 p-10 rounded-xl shadow-lg w-full border border-gray-700 mx-8">
                <h1 className="text-5xl font-extrabold text-emerald-400 mb-6 font-serif text-center drop-shadow-lg">
                    About Our Sports Store
                </h1>
                <p className="text-lg text-gray-100 font-light mb-4 leading-relaxed font-sans">
                    Welcome to{" "}
                    <span className="font-bold text-emerald-300">ActiveGear</span>, your
                    ultimate destination for premium sports tools and stylish athletic wear.
                    Whether you’re a professional athlete or just starting your fitness
                    journey, our store is designed to equip you with the best gear for every
                    sport.
                </p>
                <p className="text-lg text-gray-200 font-light mb-4 leading-relaxed font-sans">
                    Discover a wide range of high-quality equipment, from footballs and tennis
                    rackets to yoga mats and training accessories. Our collection of sportswear
                    combines comfort, durability, and the latest trends, ensuring you look and
                    feel great while performing at your best.
                </p>
                <p className="text-lg text-gray-300 font-light leading-relaxed font-sans">
                    At{" "}
                    <span className="font-bold text-emerald-300">ActiveGear</span>, we believe
                    in empowering every athlete with the right tools and apparel. Our friendly
                    team is always here to help you find exactly what you need. Thank you for
                    choosing us as your trusted sports partner!
                </p>
            </article>
        </div>
    );
}
