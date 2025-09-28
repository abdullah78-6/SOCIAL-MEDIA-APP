import { useContext } from "react";
import { Postlist } from "../STORE/main-post";
import { useNavigate } from "react-router-dom";

function Post() {
const {list,deletepost}=useContext(Postlist);
function handledelete(index){
  
  console.log("delete button is working ");
  alert("post is deleted ");
  console.log(index);
  deletepost(index);
}

  return (
    <div className="container mt-5">
      {list.length===0 ? (
        <h3>NOTHING IS PRESENT IN THE POST  </h3>
      ):(
      
    list.map((post,index)=>(

    
        <div className="card shadow-lg my-3" key={index}>
          <div className="card-body">
            
            
            <h1 className="card-text">{post.name}</h1>
            <h5 className="card-title">{post.title}</h5>
            <p className="card-title">{post.content}</p>
            <div className="d-flex justify-content-between">
              <small className="text-muted">{post.authorname}</small>
              <small className="text-muted">{post.date}</small>
              <button className="bg-danger p-2 rounded text-white" onClick={()=>handledelete(index)}>DELETE</button>
            </div>
          </div>
        </div>
        ))
        )}  
    </div>
  );
}

export default Post;
