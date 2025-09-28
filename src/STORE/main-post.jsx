import {createContext, useState } from "react";
import Create from "../components/createpost";
export const Postlist=createContext();
export function Postlistprovider({children}){
 const [list,setlist]=useState([
    {
       name:"DEFAULT USER",
       title:"WELCOME POST ",
       content:"THIS IS THE FIRST POST ",
       authorname:"ADMIN",
       date:"2025-08-17"


    
    }

])




 function addpost({n,t,c,a,d}){
    console.log("MY POST IS ADDED ");
   const newpost={
    name:n,
    title:t,
    content:c,
    authorname:a,
    date:d,
   }
    
    setlist((prev)=>[...prev,newpost]);
}
function deletepost(index){
    setlist((prev)=>prev.filter((_,i)=>i!==index))
}
return (
    <Postlist.Provider value={{list ,addpost,deletepost}}>
        {children}
    </Postlist.Provider>
)

}
