import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Login() {
  
  //const[password,setPassword]=useState("");
  //const[email,setEmail]=useState("");
  const[logindata,setLogindata]=useState({
   email:"",
   password:""
})  
  const navigate=useNavigate();
  const location=useLocation();
  function formdisplay(e)
  {
   setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
   })

}
  const print=async (event)=>
{  
    event.preventDefault();
    try{
      const response = await API.post("/api/auth/login", logindata)
      console.log("LOGIN RESPONSE:", response.data);
console.log("JWT TOKEN:", response.data.token);
      if(response.data.success === true){

        localStorage.setItem("token",response.data.token)
        const decode=jwtDecode(response.data.token)





        if(decode.role==="admin")
        {
          alert("Admin dashboard")
          navigate("/admin/admindashboard")
        }else
        {
          alert("User Dashboard")
          navigate("/dashboard")
        }
      }
    } catch(error){
         console.log(error.response.data)
    }

     
     
  };
  return ( 
       
      <form onSubmit={print}>
         {/*<h4>Enter Password:</h4>
         <input type="password" placeholder="password" value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
         <br/>
         <h4>Enter Email:</h4>
         <input type="Email" placeholder="mail" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>*/}
        {/* <button type="submit" onClick={()=>{console.log(email,password)}}>Submit</button>
        */}
        <h4>Email:</h4>
        <input type="email" placeholder="enter the email" name="email" onChange={formdisplay}/>
        <br/>
        <h4>Password:</h4>
        <input type="password" placeholder="enter the password" name="password" onChange={formdisplay}/>
        <button type="submit">Submit</button>
      </form>
    
      
     );
}

export default Login;
