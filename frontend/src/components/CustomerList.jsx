import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";


const CustomerList = () => {
    const [customer, setCustomer] = useState([]);
    const navigate = useNavigate();
    const [isLogged, setIsLogged] = useState(true);

    const handleGetCustomer = async () => {
        try {
            const res = await axios.get('http://localhost:5000/customer/list', { withCredentials: true });
            setCustomer(res.data.list);
        } catch (err) {
            console.error(err);
            if (err.response?.data?.message === 'Login first') {
                setIsLogged(false);
            }
        }
    }

    useEffect(() => {
        handleGetCustomer();
    }, []);

    const handleDelete = async (id) => {
        try {
            const confrim = window.confirm("Are you sure ?");
            if (confrim) {
                await axios.delete(`http://localhost:5000/customer/delete/${id}`, { withCredentials: true });
                await handleGetCustomer();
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
                    <h1 className="text-amber-500 font-bold text-xl">Customer list</h1>
                    <button className="bg-amber-500 py-2 px-6 text-white font-bold rounded-lg mb-3" onClick={() => navigate('/customer/add')}>Add new</button>
                </div>
                <table className="w-full">
                    <thead className="bg-amber-300 text-gray-700">
                        <tr>
                            {/* customerNumber, firstName, lastName, telephone, address */}
                            <th className="py-3 text-left px-3">Customer Number</th>
                            <th className="py-3 text-left px-3">First name</th>
                            <th className="py-3 text-left px-3">Last name</th>
                            <th className="py-3 text-left px-3">Telephone</th>
                            <th className="py-3 text-left px-3">Address</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customer?.map((sale, index) => (
                            <tr key={index} className={`${index % 2 == 0 ? 'bg-amber-200' : 'bg-gray-200'} text-gray-900 font-bold`}>
                                <td className="py-3 text-left px-3">{sale.customerNumber}</td>
                                <td className="py-3 text-left px-3">{sale.firstName}</td>
                                <td className="py-3 text-left px-3">{sale.lastName}</td>
                                <td className="py-3 text-left px-3">{sale.telephone}</td>
                                <td className="py-3 text-left px-3">{sale.address}</td>

                                <td><Link to={`/customer/update/${sale.customerNumber}`} className="bg-green-500 py-2 px-6 rounded-lg text-white hover:bg-green-300 transition-colors">Update</Link></td>
                                <td><button className="bg-red-500 py-2 px-6 rounded-lg text-white hover:bg-green-300 transition-colors" onClick={() => handleDelete(sale.customerNumber)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default CustomerList;