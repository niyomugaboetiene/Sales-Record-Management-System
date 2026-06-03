import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const MonthlyReport = () => {
    const [totals, setTotals] = useState([]);
    const [monthlyReport, setMonthlyReport] = useState([]);
    const [isLogged, setIsLogged] = useState(true);
    const navigate = useNavigate();

    const handleGetWeekyData = async () => {
        try {
            const res = await axios.get('http://localhost:5000/sale/report/monthly', { withCredentials: true });
            setMonthlyReport(res.data.report);
        } catch (err) {
            console.error(err);
            if (err.response?.data?.message === 'Login first') {
                setIsLogged(false);
            }
        }
    }

    const handleGetTotals = async () => {
        try {
            const res = await axios.get('http://localhost:5000/sale/report/totals', { withCredentials: true });
            setTotals(res.data.totals);
        } catch (err) {
            console.error(err);
           if (err.response?.data?.message === 'Login first') {
                setIsLogged(false);
            }
        }
    }

    useEffect(() => {
        handleGetWeekyData();
    }, []);

    useEffect(() => {
        handleGetTotals();
    }, []);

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
            <div className="bg-amber-500 p-2 fixed top-0 left-0 right-0 mt-25">
                <h1 className="ms-3 font-bold text-xl text-gray-800 mt-3">Quick Data</h1>
                <div className="flex  justify-between mt-3 ">
                    <div className="bg-amber-300 p-2 w-1/4 rounded-lg">
                        <h1 className="text-lg font-bold text-gray-700">Total Products</h1>
                        {totals?.product}
                    </div>
                    <div className="bg-green-200 p-1 w-1/4 rounded-lg">
                        <h1 className="text-lg font-bold text-gray-700">Total Sold products</h1>
                        {totals?.soldProduct}
                    </div>
                    
                    <div className="bg-blue-200 p-1 w-1/4 rounded-lg">
                        <h1 className="text-lg font-bold text-gray-700">Total Revenue</h1>
                        {totals?.totalRevenue}
                    </div>
                </div>
                <div className="mt-5 flex space-x-5">
                     <Link className="bg-blue-400 py-2 px-6 text-white font-bold rounded-lg hover:bg-blue-500 transition-colors" to={'/sales/report'}>Daily</Link>
                     <Link  className="bg-green-400 py-2 px-6 text-white font-bold rounded-lg  hover:bg-green-500 transition-colors" to={'/sales/report/weekly'}>Weekly</Link>
                     <Link  className="bg-purple-400 py-2 px-6 text-white font-bold rounded-lg  hover:bg-purple-500 transition-colors" to={'/sales/report/monthly'}>Monthly</Link>
                </div>
            </div>

            <div className="mt-75">
             <div className="mx-auto w-400">
                <div className="">
                    <h1 className="text-amber-500 font-bold text-xl">Monthly Report</h1>
                </div>
                <table className="w-full">
                    <thead className="bg-amber-300 text-gray-700">
                        <tr>    
                            <th className="py-3 text-left px-3">Product Id</th>
                            <th className="py-3 text-left px-3">Product Name</th>
                            <th className="py-3 text-left px-3">Customer Name</th>
                            <th className="py-3 text-left px-3">invoice Number</th>
                            <th className="py-3 text-left px-3">sales Date</th>
                            <th className="py-3 text-left px-3">Telephone</th>
                            <th className="py-3 text-left px-3">Quantity sold</th>
                            <th className="py-3 text-left px-3">Unit price</th>
                            <th className="py-3 text-left px-3">Address</th>
                            <th className="py-3 text-left px-3">paymentMethod</th>
                            <th className="py-3 text-left px-3">total amount paid</th>
                        </tr>
                    </thead>
                    <tbody>
                        {monthlyReport?.map((sale, index) => (
                            <tr key={index} className={`${index % 2 == 0 ? 'bg-amber-200' : 'bg-gray-200'} text-gray-900 font-bold`}>
                                <td className="py-3 text-left px-3">{sale.product_id}</td>
                                <td className="py-3 text-left px-3">{sale.productName}</td>
                                <td className="py-3 text-left px-3">{sale.firstName} {sale.lastName}</td>
                                <td className="py-3 text-left px-3">{sale.invoiceNumber}</td>
                                <td className="py-3 text-left px-3">{new Date(sale.salesDate).toLocaleDateString()}</td>
                                <td className="py-3 text-left px-3">{sale.telephone}</td>
                                <td className="py-3 text-left px-3">{sale.quantitySold}</td>
                                <td className="py-3 text-left px-3">{sale.unitPrice}</td>
                                <td className="py-3 text-left px-3">{sale.address}</td>
                                <td className="py-3 text-left px-3">{sale.paymentMethod}</td>
                                <td className="py-3 text-left px-3">{sale.totalAmountPaid}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            </div>
        </div>
    )
}

export default MonthlyReport;