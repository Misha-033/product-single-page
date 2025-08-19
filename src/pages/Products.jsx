import { useEffect, useState } from "react"
import Crad from "../components/Crad";

function Products() {
    const [Prods, setProds] = useState([])
    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(res => setProds(res.products));
    })
    return (
        <div className="App">
            <div className="max-w-[1440px] mt-11 flex flex-wrap gap-4 justify-center">
                {Prods.map((e) => <Crad key={e.id} id={e.id} title={e.title} price={e.price} imgUrl={e.images[0]}/>)}
            </div>
        </div>
    )
}
export default Products