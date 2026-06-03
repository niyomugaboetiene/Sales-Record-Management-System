import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    //  sername, password
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            const res = await axios.post('http://localhost:5000/auth/register', { username, password }, { withCredentials: true });
            setMessage(res.data.message);
            setTimeout(() => {
               navigate('/login');
            }, 3000);

        } catch (err) {
            console.error(err);
        }
    }


    return (
        <div className="min-h-screen bg-amber-50 flex justify-center items-center">
            <div className="bg-white p-3 rounded-lg w-1/5">
            <h1 className="text-lg text-center text-amber-500 font-bold">Register Portal</h1>
            <h1 className="text-sm text-center text-amber-500 font-bold">Members only can login.</h1>
                {message && (
                    <p>{message}</p>
                )}
                {error && (
                    <p>{error}</p>
                )}
                <div className="mt-2">
                    <label className="block text-lg text-gray-800">User Name</label>
                    <input type="text" placeholder="User name" 
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                
                <div className="mt-3">
                    <label className="block text-lg text-gray-800">Password</label>
                    <input type="password" placeholder="Password" 
                      className="bg-gray-200 w-full  py-2 rounded-full px-3"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                

                <button onClick={handleRegister} className="mt-3  w-full bg-amber-500 py-3 rounded-full text-white font-black hover:bg-amber-400 transition-colors">Register</button>
            </div>
        </div>
    )
}

export default Register;