import React, { useState } from 'react';
import './Style.css';
import {useNavigate} from 'react-router-dom';

const Login = () => {
  const navigate=useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = (e) => {
    e.preventDefault(); // prevent form refresh
    alert(`Welcome to dream capsule ${user}`);
  };

  const sub = () => {
    alert(`Queen is enthroned`);
  };
  const handleNavigate=()=>{
    navigate("/Reg");
  }

  return (
    <div className="loginContainer">
      <form onSubmit={login}>
        <label htmlFor="user">Queen's Majestic identity: </label>
        <br />
        <input
          type="text"
          placeholder="sign here Empress"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <br />
        <button type="button" onClick={sub}>Click</button>
        <br />
        <label htmlFor="pass">Queen's thumbID</label>
        <br />
        <input
          type="password"
          placeholder="Enter your password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <br />
        <button type="submit">Enthrone</button>
        <button type="button" onClick={handleNavigate}>CLICK HERE to Register</button>
      </form>
    </div>
  );
};

export default Login;
