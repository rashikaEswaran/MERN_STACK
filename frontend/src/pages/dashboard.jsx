import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dash()
{
    const location=useLocation();
    const[userdata,setUserdata]=useState("");
    const [count,setCount]=useState(0);

   
    useEffect(()=>{
             console.log("its okie")  
    },[count])

    const checkendpoint=async ()=>{
        setCount(count+1)
       const response=await API.get("/api/get");
       console.log(response.data)
    }

    return(
        <div>
           <div>{/*{userdata.username}*/} rash</div>
           <button type="button" onClick={checkendpoint}>CLICK!!!!</button>


        </div>
       
    );
}
export default Dash;