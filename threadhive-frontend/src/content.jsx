import "./App.css"
import Register from "./pages/Auth/Register.jsx"
import Login from "./pages/Auth/Login.jsx"
import { useState } from "react"


function Content (props){
  console.log('props',props);
  if (props.currentPage === "login") {  
    return <Login />;
  }
  return <Register />;  
}
export default Content;
