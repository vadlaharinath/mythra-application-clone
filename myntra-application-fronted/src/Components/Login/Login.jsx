import React, { useState } from 'react'
import '../Login/Login.css';
import logo from '../../assets/myntra-image.jpg';
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';


function Login() {
  const [num, setNum] = useState("")
  const [password, setPassword] = useState("")
  const navigate=useNavigate();



  function HandleNumber(event) {
    setNum(event.target.value);
    console.log(event.target.value);
  }
  function HandlePassword(event) {
    setPassword(event.target.value);
    console.log(event.target.value);
  }
  async function HandleButton() {
    
  
    try {
      const payload={
      number:num,
      password:password
    }
      const url=await axios.post("http://localhost:8080/api/auth/login",payload)
      console.log(url);
      
    } catch (error) {
      console.log("error",error);
      
    }

  }

  return (
    <>
      <div className="main-container">
        <div className="navabar">
          <h1>NavBar</h1>
        </div>
        <div className='main-login'>
          <div className="Login-bar">
            <div className="image-logo">
              <img id="image" src={logo} alt="logo" width="300" ></img>
            </div>

            <div className='Signup-container'>
              <h3 id="link-tag"><Link id="link-tag" to="/Login">Login</Link> <span id="or">Or</span> <Link id="link-tag" to="/SignUp">SignUp</Link></h3>
              <input onChange={HandleNumber} value={num} id="input-num" type="tel" placeholder='Mobile Number' maxLength="10"></input>
              <input onChange={HandlePassword} value={password} id="input-num" type="password" placeholder='Password' maxLength="15"></input>
              <div className="checkbox-container">
                <input className="checkbox" type="checkbox"></input>
                <div className="box">By continuing, I agree to the <a id="achor" href="#">Term of use</a>& <a id="achor" href="#">Privacy Policy</a>  and I am above 18 years old.</div>
              </div>

              <div className='button'>
                <button onClick={HandleButton}>CONTINUE</button>
              </div>
            </div>

            <div className="sign-page">
              <div className='trouble'>Have trouble logging in? <span id="get-help">Get help</span></div>
              
            </div>



          </div>
        </div>

      </div>
    </>
  )
}

export default Login;