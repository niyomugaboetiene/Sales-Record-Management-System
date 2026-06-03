import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateSales = () => {
    //  product_id, salesDate, paymentMethod, totalAmountPaid, customer_id, invoiceNumber
    const [invoiceNumber, setInvoiceNumber] = useState(0);
    const [salesDate, setSalesDate] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [totalAmountPaid, setTotalAmountPaid] = useState(0);
    const [product_id, setProduct_id] = useState("");
    const [customer_id, setCustomer_id] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const { id } = useParams();

    const [customer, setCustomer] = useState([]);
    const [product, setProduct] = useState([]);

    const handleGetCustomers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/customer/list', { withCredentials: true });
            setCustomer(res.data.list);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        handleGetCustomers();
    }, []);
    
    const handleGetExistingSales = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/sale/list/${id}`, { withCredentials: true });
            const data = res.data.list[0];
            setCustomer_id(data.customer_id);
            setInvoiceNumber(data.invoiceNumber);
            setPaymentMethod(data.paymentMethod);
            setProduct_id(data.product_id);
            setSalesDate(new Date(data.salesDate).toISOString('').split('T')[0]);
            setTotalAmountPaid(data.totalAmountPaid);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Error occured");
        }
    }


    useEffect(() => {
        handleGetExistingSales();
    }, [id]);
    
    const handleProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/product/list', { withCredentials: true });
            setProduct(res.data.list);
        } catch (err) {
            console.error(err);
           setError(err.response?.data?.message || "Error occured");
        }
    }

    useEffect(() => {
        handleProducts();
    }, []);

    const handleAddUpdate = async () => {
        try {
            const res = await axios.put(`http://localhost:5000/sale/update/${id}`, { product_id, salesDate, paymentMethod, totalAmountPaid, customer_id, invoiceNumber }, { withCredentials: true });
            setMessage(res.data.message);
            navigate('/sales/list');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Error occured");
        }
    }


    return (
        <div className="min-h-screen bg-amber-50 flex justify-center items-center">
            <div className="bg-white p-3 rounded-lg w-1/5">
            <h1 className="text-lg text-center text-amber-500 font-bold">Update Sales Portal</h1>
                {message && (
                    <p>{message}</p>
                )}
                {error && (
                    <p>{error}</p>
                )}
                <div>
                    <label className="block text-lg text-gray-800">Product</label>
                    <select 
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setProduct_id(e.target.value)}
                      value={product_id}
                    >
                        {product.map((prod, index) => (
                            <option key={index} value={prod.productCode}>{prod.productName}</option>
                        ))}
                    </select>
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Sales Date</label>
                    <input type="date" placeholder="Sales Date" 
                    value={salesDate}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setSalesDate(e.target.value)}
                    />
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Payment Methood</label>
                    <input type="text" placeholder="Payment methood" 
                    value={paymentMethod}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Total Amount Paid</label>
                    <input type="text" placeholder="total Amount Paid" 
                    value={totalAmountPaid}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setTotalAmountPaid(e.target.value)}
                    />
                </div>
        
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Invoice Number</label>
                    <input type="text" placeholder="Payment methood" 
                    value={invoiceNumber}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setInvoiceNumber(e.target.value)}
                    />
                </div>
                
                <div>
                    <label className="block text-lg text-gray-800">Customer</label>
                    <select 
                    value={customer_id}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setCustomer_id(e.target.value)}
                    >
                        {customer.map((cust, index) => (
                            <option key={index} value={cust.customerNumber}>{cust.firstName} {cust.lastName} </option>
                        ))}
                    </select>
                </div>

                <button onClick={handleAddUpdate} className="mt-3  w-full bg-amber-500 py-3 rounded-full text-white font-black hover:bg-amber-400 transition-colors">Save</button>
            </div>
        </div>
    )
}

export default UpdateSales;