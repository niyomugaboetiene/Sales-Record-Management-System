import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateCustomer = () => {
    //  firstName, lastName, telephone, address
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [telephone, setTelephone] = useState("");
    const [address, setAddress] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const { customerNumber } = useParams();

    const handleUpdateCustomer = async () => {
        try {
            const res = await axios.put(`http://localhost:5000/customer/update/${customerNumber}`, { firstName, lastName, telephone, address }, { withCredentials: true });
            setMessage(res.data.message);

            setTimeout(() => {
                navigate('/customer/list');
            }, 2000);

        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Error occured");
        }
    }

    const handleGetExistingCustomer = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/customer/list/${customerNumber}`, { withCredentials: true });
            const data = res.data.list[0];
            setAddress(data.address);
            setFirstName(data.firstName);
            setLastName(data.lastName);
            setTelephone(data.telephone);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        handleGetExistingCustomer();
    }, []);


    return (
        <div className="min-h-screen bg-amber-50 flex justify-center items-center">
            <div className="bg-white p-3 rounded-lg w-1/5">
            <h1 className="text-lg text-center text-amber-500 font-bold">Update Customer Portal</h1>
                {message && (
                    <p>{message}</p>
                )}
                {error && (
                    <p>{error}</p>
                )}
                <div className="mt-2">
                    <label className="block text-lg text-gray-800">First Name</label>
                    <input type="text" placeholder="Fist name" 
                      value={firstName}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Last Name</label>
                    <input type="text" placeholder="Last name" 
                    value={lastName}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setLastName(e.target.value)}
                    />
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Telephone</label>
                    <input type="tel" placeholder="Telephone" 
                     value={telephone}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setTelephone(e.target.value)}
                    />
                </div>
                
                <div>
                    <label className="block text-lg text-gray-800">Address</label>
                    <input type="text" placeholder="Address" 
                      value={address}
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setAddress(e.target.value)}
                    />
                </div>

                <button onClick={handleUpdateCustomer} className="mt-3  w-full bg-amber-500 py-3 rounded-full text-white font-black hover:bg-amber-400 transition-colors">Save</button>
            </div>
        </div>
    )
}

export default UpdateCustomer;