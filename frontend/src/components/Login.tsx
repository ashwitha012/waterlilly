import { useState } from "react";
import axios from "axios";
interface Props{
    onLogin:(token:string)=>void;
}
export default function Login({onLogin}:Props) {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const handleLogin=async()=>{
        try {
            const res =await axios.post("http://localhost:4000/api/login",{email,password});
            onLogin(res.data.token);
        } catch {
            alert("Invalid Credentials");
        }
    };
    return(
        <div className="p-4 border rounded shadow">
            <h2 className="text-xl font-bold mb-2">Login</h2>
            <input className="border p-2 w-full mb-2" type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input className="border p-2 w-full mb-2" type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
<button onClick={handleLogin} className="bg-green-500 text-white px-4 py-2 rounded">
    Login
</button>
        </div>
    );
}