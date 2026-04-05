import Header from "./Header";
import { useNavigate } from "react-router-dom";
import { useState,useRef } from "react";
import { checkValidData } from "../utils/validate";
import {createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile } from "firebase/auth";
import {auth} from '../utils/firebase.js'

const Login=()=>
{  const navigate=useNavigate();
   const [isSignInForm,setSignInForm]=useState(true);
   const [errorMessage,setErrorMessage]=useState(null);
   const email=useRef(null);
   const password=useRef(null);
   const name=useRef(null);
   const toggleSignInForm=()=>
{
   setSignInForm(!isSignInForm);
};

const handleButtonClick=()=>
{
setErrorMessage(checkValidData(email.current.value,password.current.value));
if(errorMessage) return;
if(isSignInForm)
{
signInWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    console.log("Login success:", userCredential.user);
       

  })
  .catch((error) => {
    setErrorMessage(error.message);
  });
}
else
{
  
  createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    console.log(userCredential.user);
    updateProfile(userCredential.user, {
  displayName: name.current.value})
.then(() => {
  console.log("Profile updated");
})
.catch((error) => {
  setErrorMessage(error.message);
});
    navigate('/browse');
  })
  .catch((error) => {
    setErrorMessage(error.message);
  });
};
}
console.log(errorMessage);

    return <div className="flex flex-col ">
     <div>
        <Header/>
      </div>
        <div className="bg-opacity-80 flex flex-col justify-center items-center h-3/4 "> 
    
        <form onSubmit={(e)=>e.preventDefault()}className="bg-black p-10 flex flex-col    justify-center items-center w-2/6 rounded-lg">
        <div className="text-white font-bold pb-2 my-2">{isSignInForm?"Sign in" :"Sign Up"}</div>
        {!isSignInForm&&(<input type="text" ref={name} placeholder="Name" className=" bg-white p-2 m-2 border border-gray-400 rounded w-5/6"/>)}
       <input ref={email} type="text" placeholder="Email Address" className=" bg-white p-2 m-2 border border-gray-400 rounded w-5/6"/>
       <input ref={password} type="password" placeholder="Password" className="p-2 m-2 border bg-white  border-gray-400 rounded w-5/6"/>
       <p className="text-red-400">{errorMessage}</p>
       <button className="p-2 m-4 bg-red-600 text-white w-5/6 rounded-lg" onClick={handleButtonClick}>{isSignInForm?"Sign in" :"Sign Up"}</button>
       <p onClick={toggleSignInForm} className="text-white cursor-pointer">{isSignInForm?"New to Netflix? Sign up now":"Already a User? Sign in now"}</p>
       </form>
       </div>
    </div> 
};

export default Login;