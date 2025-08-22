import { useState } from "react";
import axios from "axios";
interface Props{
    onSignup:()=>void;
}
export default function Login({onSignup}:Props) {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const handleSignup=async()=>{
        try {
            await axios.post("http://localhost:4000/api/signup",{email,password});
            alert("signup successfull");
            onSignup();
        } catch (err:any){
            alert("signup failed" + err.response?.data?.error);
        }
    };
    return(
        <div className="p-4 border rounded shadow">
            <h2 className="text-xl font-bold mb-2">Login</h2>
            <input className="border p-2 w-full mb-2" type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input className="border p-2 w-full mb-2" type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
<button onClick={handleSignup} className="bg-green-500 text-white px-4 py-2 rounded">
   signup 
</button>
        </div>
    );
}