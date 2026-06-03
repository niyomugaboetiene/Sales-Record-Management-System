import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateProduct = () => {
    //  productName, quantitySold, unitPrice, customer_id
    const [productName, setProductName] = useState("");
    const [quantitySold, setQuantitySold] = useState("");
    const [unitPrice, setUniPrice] = useState("");
    const [customer_id, setCustomer_id] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const { productCode } = useParams();

    const navigate = useNavigate();

    const [customer, setCustomer] = useState([]);

    const handleGetCustomers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/customer/list', { withCredentials: true });
            setCustomer(res.data.list);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Error occured");
        }
    }

    useEffect(() => {
        handleGetCustomers();
    }, []);
    
    const handleGetProductIfExist = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/product/list/${productCode}`, { withCredentials: true });
            const data = res.data.list[0];

            setCustomer_id(data.customer_id);
            setProductName(data.productName);
            setQuantitySold(data.quantitySold);
            setUniPrice(data.unitPrice);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Error occured");
        }
    }

    useEffect(() => {
        handleGetProductIfExist();
    }, []);

    const handleUpdateProduct = async () => {
        try {
            const res = await axios.put(`http://localhost:5000/product/update/${productCode}`, { productName, quantitySold, unitPrice, customer_id }, { withCredentials: true });
            setMessage(res.data.message);
            setTimeout(() => {
                navigate('/product/list');
            }, 2000);
        } catch (err) {
            console.error(err);
        }
    }


    return (
        <div className="min-h-screen bg-amber-50 flex justify-center items-center">
            <div className="bg-white p-3 rounded-lg w-1/5">
            <h1 className="text-lg text-center text-amber-500 font-bold">Update Product Portal</h1>
                {message && (
                    <p>{message}</p>
                )}
                {error && (
                    <p>{error}</p>
                )}
                <div className="mt-2">
                    <label className="block text-lg text-gray-800">Product name</label>
                    <input type="text" 
                      placeholder="Product name" 
                      value={productName}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setProductName(e.target.value)}
                    />
                </div>
                
                {/* productName, quantitySold, unitPrice, customer_id */}
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Quantity Sold</label>
                    <input type="number" placeholder="Quantity sold" 
                      value={quantitySold}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setQuantitySold(e.target.value)}
                    />
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Unit Price</label>
                    <input type="number" placeholder="Unit price" 
                      value={unitPrice}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setUniPrice(e.target.value)}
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

                <button onClick={handleUpdateProduct} className="mt-3  w-full bg-amber-500 py-3 rounded-full text-white font-black hover:bg-amber-400 transition-colors">Save</button>
            </div>
        </div>
    )
}

export default UpdateProduct;