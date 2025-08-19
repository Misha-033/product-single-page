import { Link, Outlet } from "react-router-dom"

function Layout() {
    return (
        <>
            <header className=" flex justify-around bg-blue-950 py-6 gap-4 text-white">
                <Link to="/products" className=" text-yellow-600 text-2xl">Logo</Link>
                <nav>
                    <ul className=" flex gap-3 text-xl">
                        <Link to="/" className="hover:text-yellow-600">Home</Link>
                        <Link to="/products" className="hover:text-yellow-600">Products</Link>
                    </ul>
                </nav>

            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <h2>Footer</h2>
            </footer>
        </>
    )
}
export default Layout