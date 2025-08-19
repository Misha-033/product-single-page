import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

function ProductSingle() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [glavni, setGlavni] = useState(null)

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(res => res.json())
            .then(res => {
                setProduct(res)
                setGlavni(res.images[0])
            });
    }, [])
    if (!product) {
        return <div>Not Founded</div>
    }
    return (
        <div className="App">

            <div className="w-72 min-h-80 flex gap-10 rounded shadow-lg flex-col justify-center text-start mt-20">
                <div className="w-72 h-40 flex justify-center items-center">
                    <img src={glavni} className="w-64"/>
                </div>
                <div>
                    <h1 className="text-start p-2 text-orange-600">{product.title}</h1>
                    <div className="w-10 flex gap-5">
                        {product.images.length > 1 &&
                            product.images.map(e => <img onClick={() => setGlavni(e)} className=" w-[140px]" src={e} key={e} />)
                        }
                    </div>
                    <p className="p-2 text-slate-500">{product.description}</p>
                    <button className="w-72 h-10 border-black">Add To Basket</button>
                </div>

            </div>

        </div>
    )
}
export default ProductSingle