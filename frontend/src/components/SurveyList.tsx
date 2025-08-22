import { useEffect, useState } from "react";
import axios from "axios";
interface Props{
    token:string;
}
export default function SurveyList({token}:Props) {
    const[surveys,setSurveys]=useState<any[]>([]);
    useEffect(()=>{
        axios.get("http://localhost:4000/api/survey",{
            headers:{
                Authorization: `Bearer ${token}`,

            },
        }).then(res=>setSurveys(res.data));
    },[token]);
    return(
        <div className="p-4 border rounded shadow">
            <h2 className="text=xl font-bold mb-2">your submissions</h2>
            {
                surveys.length===0?(<p> no submissions yet</p>):(
                    surveys.map((s,i)=>(
                        <div key={i} className="border p-2 mb-2 rounded">
                            <p><b>Name</b>{s.name}</p>
                             <p><b>Age</b>{s.age}</p>
                              <p><b>Gender</b>{s.gender}</p>
                               <p><b>income</b>{s.income}</p>
                                <p><b>Conditions</b>{s.conditions}</p>
                                </div>
                    ))
                )
            }
        </div>
    );
}