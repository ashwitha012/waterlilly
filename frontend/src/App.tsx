import { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import SurveyForm from "./components/SurveyForm";
import SurveyList from "./components/SurveyList";
function App() {
  const[token,setToken]=useState(localStorage.getItem("token"));
  const[view,setView]=useState("login");
  const handleLogin=(jwt:string)=>{
    localStorage.setItem("token",jwt);
    setToken(jwt);
    setView("survey");
  };
  const handleLogout=()=>{
    localStorage.removeItem("token");
    setToken(null);
    setView("login");
  };
  return(
    <div className="p-6 max-w-lg mx-auto">
      {!token?(view==="login")?(
        <>
        <Login onLogin={handleLogin}/>
        <p className="mt-2 test-sm">
          No account?{" "}
          <button onClick={()=>setView("signup")} className="text-blue-500 underline">signup</button>
        </p>
        </>
      ) :(
        <>
        <Signup onSignup={()=>setView("login")}/>
        <p className="mt-2 test-sm">
          Already have an account?{" "}
          <button onClick={()=>setView("login")} className="text-blue-500 underline">login</button>
        </p>
        </>
      ) :(
        <>
        <button onClick={handleLogout} className="mb-4 bg-red-500 text-white px-3 py-1 rounded">logout</button>
        <SurveyForm token={token}/>
        <SurveyList token={token}/>
        </>
      )}
    

    </div>
  );
}
export default App;
