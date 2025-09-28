import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import {RouterProvider,createBrowserRouter} from "react-router-dom";
import Post from "./components/posts.jsx";
import Create from "./components/createpost.jsx";
import App from './App.jsx'
import { Postlistprovider } from './STORE/main-post.jsx';
import { useNavigate } from 'react-router-dom';

const router =createBrowserRouter([
  // { path:"/", 
  //   element:<App></App>
  //  },
  //  { path:"/posts",
  //    element:<Post/>
  //    },
  //   { path:"/createpost",
  //      element:<Create/>
  // }



  {
    path: "/",
    element: <App />,   
    children: [
      {
        index: true,     
        element: <Post />
      },
      {
        path: "posts",   
        element: <Post />
      },
      {
        path: "createpost",
        element: <Create />
      }
    ]
  }
  
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Postlistprovider>
   <RouterProvider router={router}></RouterProvider>
   </Postlistprovider>
  </StrictMode>,
)
