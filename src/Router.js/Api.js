import React,{useState} from 'react'
import axios from'axios';

function Api() {
    const [users, setUsers] = useState([]);
    const [inp,setInp]=useState("");

    const handleGet = () => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((result)=>{console.log(result.data[1].username)})
        .catch((err)=>{console.log(err)})
    };

    const handleSubmit=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((result)=>{setUsers([...result.data])})
        .catch((err)=>{console.log(err)})
    }

    const handlePost=()=>{
        axios.post("https://jsonplaceholder.typicode.com/users")
        .then((result) => {
            setUsers([...users,{id:users.length+1, name:inp, email:`${inp}@gmail.com`}])
            setInp("")
        })
        .catch((error) => {
            console.error(error);
        });
    }

    const handlePut=(id,newvalue)=>{
        if (id > 10) {
            // Local update only for fake users
            setUsers(users.map((item) =>
              item.id === id ? { ...item, name: newvalue, email: `${newvalue}@gmail.com` } : item
            ));
            return;
        }

        // Real API update for existing users (id 1–10)
        axios.put(`https://jsonplaceholder.typicode.com/users/${id}`,{
          name:newvalue,
          email:`${newvalue}@gmail.com` })
        .then((result) => {
            setUsers(users.map((item)=>
              item.id===id ? result.data : item
            ));
        })
        .catch((error) => {
            console.error(error);
        });
    }

    return (
        <div>
            <button onClick={handlePost}>POst</button>
            <input type="text" value={inp}
            onChange={(e)=>setInp(e.target.value)}/><br/><br/>
            
            <button onClick={handleGet}>GET LINK IN CONSOLE</button><br/>
            <button onClick={handleSubmit}>GET USERS</button>
            
            <ul>
                {users.map((value,index) => (
                    <li key={index}>
            <input 
            type="text" 
            defaultValue={value.name} 
            onBlur={(e)=>handlePut(value.id, e.target.value)}
            />
<br/>
Name: {value.name}<br/>
Email: {value.email}
<button onClick={()=>handlePut(value.id, value.name)}>UPDATE</button>
    </li>
        ))}
    </ul>
     </div>
    );
}

export default Api;
