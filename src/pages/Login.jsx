import { useState } from "react"
import api from "../axiosInstance";

export default function Login (){
    const[email,setEmail] = useState("");
    const[password,setPassword]=useState("");
        const handleLogin = async() =>{
            try{
                const response =await api.post("http://localhost:5000/api/auth/login", {email, password});
            localStorage.setItem("token",response.data.token);
           // window.location.href('/customers')
           console.log("login")
            }
            catch(err){
                alert("invalid credentials")
            }
        }
console.log(email, password,"emp")
    return(
        <div>
            <input placeholder="Email"
            onChange={e=>setEmail(e.target.value)} />
           <input placeholder="Password"
            onChange={e=>setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
        </div>
    )

}