import { useContext, useState } from "react";
import Posts from "./posts.jsx";
import Create from "./createpost.jsx";
import { Postlist } from "../STORE/main-post.jsx";
import { Outlet } from "react-router-dom";



function Side({a}){
  const[tab,selectedtab]=useState("HOME");
  

  
  return  <>
  {/* side bar */}
   <div className={`d-flex ${a}`} >
      {/* Sidebar */}
      <div
        className="d-flex flex-column flex-shrink-0 p-3 bg-dark text-white"
        style={{ width: "250px", height: "100vh" }}
      >
        <a
          href="#"
          className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
        >
          <span className="fs-4">My Sidebar</span>
        </a>
        <hr />
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item">
           
           
           
            <a onClick={()=>selectedtab("HOME")}  href="#" className={` bg-danger p-1 m-6 active text-white nav-link ${tab==="HOME"?"active":""}`} >
              HOME
            </a>
                 
          </li>
          <li>
            
          </li>
          <li>
            <a href="#" onClick={()=>selectedtab("CREATE-POST")} className={`bg-danger p-1 m-1 text-white nav-link ${tab==="CREATE-POST"?"active":""}`}>
              CREATE-POST
            </a>
          </li>
          
          
        </ul>
        <hr />
        <div className="dropdown">
          <a
            href="#"
            className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
            id="dropdownUser1"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <img
             src="/profile.png"
              alt=""
              width="32"
              height="32"
              className="rounded-circle me-2"
            />
            <strong>User</strong>
          </a>
          <ul className="dropdown-menu dropdown-menu-dark text-small shadow">
            <li>
              <a className="dropdown-item" href="#">
                Settings
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                Profile
              </a>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <a className="dropdown-item" href="#">
                Sign out
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Content */} 
       <div className="p-4" style={{ flex: 1 }}>
        {tab==="HOME"&&<Posts/>}
        {tab==="CREATE-POST"&&<Create/>}
        </div>
    </div>
    

  



  </>
}
export default Side;