import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/formSchema/api";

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
   e.preventDefault();
   setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
   })

}
  const print=async (event)=>
{  
    console.log("inside")
    event.preventDefault();
    try{
       console.log("inside")
      const response = await API.post("/api/users/login", logindata)
      if(response.data.success === true){
        alert("login success");
        navigate("/dashboard", {state: response.data.user})
      }
    } catch(error){
      console.log(error.response.data);
      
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
