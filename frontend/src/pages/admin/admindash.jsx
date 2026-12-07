import { useEffect, useState } from "react";
import API from "../../components/formSchema/api";

function Admindash() {

     const [userdata,setUserdata]=useState([]);
     useEffect(()=>{
        const getdata=async ()=>
        {
            try
            {
                const response=await API.get("/api/users/getusers");
                if(response.data.success===true)
                {
                    setUserdata(response.data.data)
                }else{
                    console.log(response.data.message)
                }
            }catch(error)
            {
                
    console.log("STATUS:", error.response?.status);
    console.log("BACKEND MESSAGE:", error.response?.data);
}
            
          
        }
        getdata();
     },[])



    return (  
       <div>
       <table> 

        <thead>
            <tr>
            <th>S.no</th>
            <th>user_id</th>
            <th>name</th>
            <th>email</th>
            </tr>
        </thead>
        <tbody>
            {userdata.map((user,index)=>(
                <tr key={user._id}>
                    <td>{index+1}</td>
                    <td>{user._id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                </tr>

            ))}
        </tbody>
       </table>

       </div>
    );
}

export default Admindash;