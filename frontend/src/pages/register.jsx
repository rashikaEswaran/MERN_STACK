/*import { useState } from "react";

function User() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [panId, setPanId] = useState("");
  const [aadhaarId, setAadhaarId] = useState("");
  const display = (e) => {
    e.preventDefault();
    console.log({ name, age, panId, aadhaarId });
  };

  return (
    <div className="flex items-center justify-center">
      
      <form onSubmit={display} > <h4>Name:</h4>
        <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
        <br/>
        <h4>Age:</h4>
        <input type="number" placeholder="Enter age" value={age} onChange={(e) => setAge(e.target.value)} />
        <br />
        <h4>PAN ID:</h4>
        <input type="text" placeholder="Enter PAN ID" value={panId} onChange={(e) => setPanId(e.target.value)} />
        <br />
        <h4>Aadhaar ID:</h4>
        <input type="text" placeholder="Enter Aadhaar ID" value={aadhaarId}onChange={(e) => setAadhaarId(e.target.value)} />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}*/

import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/formSchema/registerschema";
import { useForm } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import API from "../components/formSchema/api";


function Register()
{   
    const navigate=useNavigate();
    const {register,handleSubmit,formState:
        {errors}}=useForm({resolver:zodResolver(registerschema)})

    const onSubmit1 = async (data)=>{
      try{
        console.log(data);
        const response=await API.post("/api/users/register",data)
       if(response.data.success===true)
       {
        alert("REGISTERED and stored in db");
        navigate("/")
       }
      }catch(error)
      {
        console.log("inside register.jsx")
        console.log(error.response?.data)
        console.log(error.message);
      }
       
    }



    return(
        
<div className="h-screen w-screen bg-gray-100">
       <div className="bg-stone-300 w-[320px] min-h-300px p-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl shadow-2xl shadow-black ">
       <h2 className="text-2xl font-bold text-center text-black mb-6">REGISTRATION</h2>
       <form onSubmit={handleSubmit(onSubmit1)} className="flex flex-col gap-3">
            <div>
            <label className="block font-semibold mb-1">Name</label>
            <input type="text" placeholder="Enter name" {...register("name")} className="w-full p-2 rounded-2xl outline-none border border-orange-300 focus:ring-2 focus:ring-orange-500"/>
            <p className="text-red-600 text-sm">{errors.name?.message}</p>
            </div>
            <div>
            <label className="block font-semibold mb-1">Email</label>
            <input type="email" placeholder="Enter email" {...register("email")} className="w-full p-2 rounded-2xl outline-none border border-orange-300 focus:ring-2 focus:ring-orange-500"/>
            <p className="text-red-600 text-sm">{errors.email?.message}</p>
            </div>
            <div>
            <label className="block font-semibold mb-1">Password</label>
            <input type="password" placeholder="Enter password" {...register("password")} className="w-full p-2 rounded-2xl outline-none border border-orange-300 focus:ring-2 focus:ring-orange-500"/>
            <p className="text-red-600 text-sm">{errors.password?.message}</p>
            </div>
            <div>
            <label className="block font-semibold mb-1">Age</label>
            <input type="number" placeholder="Enter age" {...register("age")} className="w-full p-2 rounded-2xl outline-none border border-orange-300 focus:ring-2 focus:ring-orange-500"/>
            <p className="text-red-600 text-sm">{errors.age?.message}</p>
            </div>
            <button type="submit" className="w-200px bg-orange-500 hover:bg-orange-600 text-black font-bold p-2 rounded-3xl mt-2 transition"> SUBMIT </button>
        </form>
        </div>
</div>

    );
}

export default Register;