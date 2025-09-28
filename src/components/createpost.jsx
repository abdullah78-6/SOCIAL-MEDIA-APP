import { useContext, useState } from "react";
import { Postlist } from "../STORE/main-post";
import { useNavigate } from "react-router-dom";
function n(){
  let navigate=useNavigate();
  navigate("/createpost");
}



function Create() {
  const {addpost}=useContext(Postlist);
  
  let [name,setname]=useState();
  let [title,settitle]=useState();
  let [content,setcontent]=useState();
  let [author,setauthor]=useState();
  let [date,setdate]=useState();
const handleonsubmit=(e)=>{
  alert("POST IS CREATED");
  e.preventDefault();
  addpost({n:name,t:title,c:content,a:author,d:date});
  setname("");
  settitle("");
  setcontent("");
  setauthor("");
  setdate("");
    
  
}
    
  return (
   
    <div className="container mt-4">
      <div className="card shadow-lg p-4">
        <h3 className="mb-3 text-center">Create a Post</h3>

        <form onSubmit={handleonsubmit}>
          {/* Name */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Enter your name"
              required
              onChange={(e)=>setname(e.target.value)}
              
              />
          </div>

          {/* Title */}
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              id="title"
              className="form-control"
              placeholder="Enter title"
              required
              onChange={(e)=>settitle(e.target.value)}
              
            />
          </div>

          {/* Content */}
          <div className="mb-3">
            <label htmlFor="content" className="form-label">
              Content
            </label>
            <textarea
              id="content"
              className="form-control"
              placeholder="Enter content"
              rows="4"
              required
              onChange={(e)=>setcontent(e.target.value)}
              
            ></textarea>
          </div>
              <div className="mb-3">
            <label htmlFor="name" className="form-label">
                  Author Name
            </label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Author Name "
              required
              onChange={(e)=>setauthor(e.target.value)}
              
              />
          </div>



            <div className="mb-3">
            <label htmlFor="name" className="form-label">
                  Date 
            </label>
            <input
              type="date"
              id="name"
              className="form-control"
              
              required
              onChange={(e)=>setdate(e.target.value)}
              
              />
          </div>

          {/* Submit Button */}
          <button type="submit" className=" btn bg-primary w-100">POST</button>

         
        </form>
      </div>
    </div>

  );
}

export default Create;
