import { useState } from "react";
import Side from "./sidebar.jsx";
import {Link} from "react-router-dom";


function Head(){
  let [side,setside]=useState("d-none");
  let handlesidebar=()=>{
    console.log("SIDE BAR IS ACTIVE ");
    setside((prev)=>(prev==="d-none"?"":"d-none"));



  }
     return <>
    
     
      
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* Brand */}
        <a className="navbar-brand" href="#">QIDWAIS-media</a>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span onClick={handlesidebar} className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to ="/posts" className="nav-link active" href="#">Posts</Link>
            </li>
            <li className="nav-item">
              
            </li>
            <li className="nav-item">
              <Link to="/createpost" className="nav-link" href="#">Create-post</Link>
            </li>
            <li className="nav-item">
              
            </li>
          </ul>
        </div>
      </div>
    </nav>
    {/* side bar  */}
 <Side a={side}/>
 
   
  </>
  

}
export default Head;