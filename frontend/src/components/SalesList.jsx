import axios from "axios";
import { useState, useEffect } from "react";
import {Link, useNavigate} from "react-router-dom";


const SalesList = () => {
    const [sales, setSales] = useState([]);
    const navigate = useNavigate();
    const [isLogged, setIsLogged] = useState(true);

    const handleGetSales = async () => {
        try {
            const res = await axios.get('http://localhost:5000/sale/list', { withCredentials: true });
            setSales(res.data.list);
        } catch (err) {
            console.error(err);
            if (err.response?.data?.message === 'Login first') {
                setIsLogged(false);
            }
        }
    }

    useEffect(() => {
        handleGetSales();
    }, []);

    const handleDelete = async (id) => {
        try {
            const confrim = window.confirm("Are you sure ?");
            if (confrim) {
                await axios.delete(`http://localhost:5000/sale/delete/${id}`, { withCredentials: true });
                await handleGetSales();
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
                    <h1 className="text-amber-500 font-bold text-xl">Sales list</h1>
                    <button className="bg-amber-500 py-2 px-6 text-white font-bold rounded-lg mb-3" onClick={() => navigate('/sales/add')}>Add new</button>
                </div>
                <table className="w-full">
                    <thead className="bg-amber-300 text-gray-700">
                        <tr>
                            {/* invoiceNumber, salesDate, paymentMethod, totalAmountPaid, customer_id, product_id */}
                            <th className="py-3 text-left px-3">Product Name</th>
                            <th className="py-3 text-left px-3">Customer Name</th>
                            <th className="py-3 text-left px-3">invoice Number</th>
                            <th className="py-3 text-left px-3">sales Date</th>
                            <th className="py-3 text-left px-3">paymentMethod</th>
                            <th className="py-3 text-left px-3">total amount paid</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales?.map((sale, index) => (
                            <tr key={index} className={`${index % 2 == 0 ? 'bg-amber-200' : 'bg-gray-200'} text-gray-900 font-bold`}>
                                <td className="py-3 text-left px-3">{sale.productName}</td>
                                <td className="py-3 text-left px-3">{sale.firstName} {sale.lastName}</td>
                                <td className="py-3 text-left px-3">{sale.invoiceNumber}</td>
                                <td className="py-3 text-left px-3">{new Date(sale.salesDate).toLocaleDateString()}</td>
                                <td className="py-3 text-left px-3">{sale.paymentMethod}</td>
                                <td className="py-3 text-left px-3">{sale.totalAmountPaid}</td>

                                <td><Link to={`/sales/update/${sale.id}`} className="bg-green-500 py-2 px-6 rounded-lg text-white hover:bg-green-300 transition-colors">Update</Link></td>
                                <td><button className="bg-red-500 py-2 px-6 rounded-lg text-white hover:bg-green-300 transition-colors" onClick={() => handleDelete(sale.id)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default SalesList;