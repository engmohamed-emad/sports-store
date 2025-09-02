import shirt1 from "@/public/shirt1.webp";
import shirt2 from "@/public/shirt2.webp";
import shirt3 from "@/public/shirt3.webp";
import shirt4 from "@/public/shirt4.webp";
import rope from "@/public/rope.webp";
import resist from "@/public/resist.webp";
import gloves1 from "@/public/gloves1.webp";
import dumple1 from "@/public/dumple1.webp";
import dumple2 from "@/public/dumple2.webp";
import dumple3 from "@/public/dumple3.webp";
import Product from "./Product";
function ProductsList() {
    const items = [
        {
            id: 1,
            name: "shirt1",
            description: "High-quality football shirt for all skill levels.",
            image: shirt1,
            price: 29.99
        },
        {
            id: 2,
            name: "shirt2",
            description: "High-quality tennis shirt.",
            image: shirt2,
            price: 89.99
        },
        {
            id: 3,
            name: "shirt3",
            description: "Eco-friendly sports shirt for all practices.",
            image: shirt3,
            price: 39.99
        },
        {
            id: 4,
            name: "Running Shirt",
            description: "Breathable shirt for running and workouts.",
            image: shirt4,
            price: 24.99
        },
        {
            id: 5,
            name: "Jump Rope",
            description: "Durable jump rope for cardio exercises.",
            image: rope,
            price: 14.99
        },
        {
            id: 6,
            name: "Resistance Band",
            description: "Versatile resistance band for strength training.",
            image: resist,
            price: 19.99
        },
        {
            id: 7,
            name: "Workout Gloves",
            description: "Comfortable gloves for weightlifting.",
            image: gloves1,
            price: 17.99
        },
        {
            id: 8,
            name: "Dumbbell Set 1kg",
            description: "Pair of 1kg dumbbells for light workouts.",
            image: dumple1,
            price: 15.99
        },
        {
            id: 9,
            name: "Dumbbell Set 2kg",
            description: "Pair of 2kg dumbbells for moderate workouts.",
            image: dumple2,
            price: 19.99
        },
        {
            id: 10,
            name: "Dumbbell Set 5kg",
            description: "Pair of 5kg dumbbells for intense workouts.",
            image: dumple3,
            price: 29.99
        }
    ];
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map(item => (
               <Product key={item.id} item={item} />
            ))}
            </div>
    )
}

export default ProductsList;