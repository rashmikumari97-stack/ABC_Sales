import { useEffect, useState } from "react"
import api from "../axiosInstance"

export default function Order (){
const [orderData,setOrderData] = useState("")
useEffect(()=>{
    api.get("/orders").then(res=>setOrderData(res.data.message))
},[])

    return(<div>
        <h2>{orderData}</h2>
    </div>)
}