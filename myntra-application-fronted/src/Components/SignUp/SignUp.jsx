import React, { useState } from 'react';
import logo from '../../assets/myntra-image.jpg';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../SignUp/SignUp.css';
function SignUp() {
    const[num,Updatenum]=useState("");
    const[password,updatepassword]=useState("");
     const navigate = useNavigate();
    function HandleNumber(event){
        console.log(event.target.value);
        Updatenum(event.target.value);



    }
    function HandlePassword(event){
        console.log(event.target.value);
        updatepassword(event.target.value)


    }
    function HandlaButton(){
        if(num==="" && password===""){
            navigate("/login")
            alert("user Details succesfully created")
        }else{
            alert("user not created")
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
                            <h3 id="link-tag">Create your Account</h3>
                            <h5>Enter your mobile number:</h5>
                            <input onChange={HandleNumber} value={num} id="input-num" type="tel" placeholder='Mobile Number' maxLength="10"></input>
                            <h5>create your Password:</h5>
                            <input onChange={HandlePassword} value={password} id="input-num" type="password" placeholder='Password' maxLength="15"></input>
                            <div className="checkbox-container">
                                <input className="checkbox" type="checkbox"></input>
                                <div className="box">By continuing, I agree to the <a id="achor" href="#">Term of use</a>& <a id="achor" href="#">Privacy Policy</a>  and I am above 18 years old.</div>
                            </div>

                            <div className='button'>
                                <button onClick={HandlaButton}>SignUp</button>
                            </div>
                        </div>




                    </div>
                </div>

            </div>
        </>

    )
}
export default SignUp;