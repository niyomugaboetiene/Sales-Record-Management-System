import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";


const ProductList = () => {
    const [product, setProduct] = useState([]);
    const navigate = useNavigate();
    const [isLogged, setIsLogged] = useState(true);

    const handleGetProduct = async () => {
        try {
            const res = await axios.get('http://localhost:5000/product/list', { withCredentials: true });
            setProduct(res.data.list);
        } catch (err) {
            console.error(err);
            if (err.response?.data?.message === 'Login first') {
                setIsLogged(false);
            }
        }
    }

    useEffect(() => {
        handleGetProduct();
    }, []);

    const handleDelete = async (id) => {
        try {
            const confrim = window.confirm("Are you sure ?");
            if (confrim) {
                await axios.delete(`http://localhost:5000/product/delete/${id}`, { withCredentials: true });
                await handleGetProduct();
            }
        } catch (err) {
            console.error(err);
            if (err.response?.data?.message === 'Login first') {
                setIsLogged(false);
            }
        }
    } 

     if (!isLogged) {
        return (
            <div className="bg-yellow-300 p-3 mt-70 w-1/4  ms-180 h-40 rounded-lg">
               <div>
                <h2 className="text-center text-lg text-white font-bold mt-4">Security Alert</h2>
                <p className="text-center text-yellow-700 font-bold">Please login to  access this data.</p>
                <button onClick={() => navigate('/login')} className="bg-amber-500 ms-40 mt-3 py-3 px-12 rounded-full text-white font-black">Login</button>
               </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-amber-50">
            <div className="max-w-7xl mx-auto w-full mt-35">
                <div className="flex justify-between">
                    <h1 className="text-amber-500 font-bold text-xl">Products list</h1>
                    <button className="bg-amber-500 py-2 px-6 text-white font-bold rounded-lg mb-3" onClick={() => navigate('/product/add')}>Add new</button>
                </div>
                <table className="w-full">
                    <thead className="bg-amber-300 text-gray-700">
                        <tr>
                            {/* productName, quantitySold, unitPrice, customer_id */}
                            <th className="py-3 text-left px-3">Product Name</th>
                            <th className="py-3 text-left px-3">Quantity Sold</th>
                            <th className="py-3 text-left px-3">Unit Price</th>
                            <th className="py-3 text-left px-3">Customer Names</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {product?.map((sale, index) => (
                            <tr key={index} className={`${index % 2 == 0 ? 'bg-amber-200' : 'bg-gray-200'} text-gray-900 font-bold`}>
                                <td className="py-3 text-left px-3">{sale.productName}</td>
                                <td className="py-3 text-left px-3">{sale.quantitySold}</td>
                                <td className="py-3 text-left px-3">{sale.unitPrice}</td>
                                <td className="py-3 text-left px-3">{sale.firstName}</td>

                                <td><Link to={`/product/update/${sale.productCode}`} className="bg-green-500 py-2 px-6 rounded-lg text-white hover:bg-green-300 transition-colors">Update</Link></td>
                                <td><button className="bg-red-500 py-2 px-6 rounded-lg text-white hover:bg-green-300 transition-colors" onClick={() => handleDelete(sale.productCode)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ProductList;