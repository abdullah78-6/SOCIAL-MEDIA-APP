import './App.css'
import Head from "./components/header.jsx";
import Side from "./components/sidebar.jsx";
import Foot from "./components/footer.jsx";
import Post from "./components/posts.jsx";
import { useState } from 'react';
import { Postlist } from './STORE/main-post.jsx';
import { Postlistprovider } from './STORE/main-post.jsx';
import Create from './components/createpost.jsx';
import { Outlet } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';



function App() {
    
  return <>
  <Postlistprovider>

  <Head/>
  
  <Outlet/>
  <Foot/>
  </Postlistprovider>
   
  </>
  
  
 
}

export default App
