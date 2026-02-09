import { Link } from "react-router-dom";

export default function MasterLayout({children}){


    return(
        <div className="flex min-h-screen">
            <div className="w-56 bg-gray-800 text-white p-4 ">
                <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
                <nav className="space-y-2">
               <Link to='/customers' className="block hover:bg-gray-700 p-2">Customers</Link>
                 <Link to='/products' className="block hover:bg-gray-700 p-2">Products</Link>
                   <Link to='/discounts' className="block hover:bg-gray-700 p-2">Discounts</Link>
                     <Link to='/taxations' className="block hover:bg-gray-700 p-2">Taxations</Link>
                </nav>
            </div>
            <div className="flex-1 p-6 bg-gray-100">
                {children}
            </div>
            </div>
    )
}