import { Link } from "react-router-dom"

function Crad({ id, title, price, imgUrl,}) {
    return (
        <div className=" w-56 p-4 rounded shadow-lg text-start">
            <img className=" w-full h-44 object-contain" src={imgUrl} alt={title} />
            <h3><Link to={id.toString()}> {title} </Link></h3>
            <span>{price}</span>
        </div>
    )
}
export default Crad