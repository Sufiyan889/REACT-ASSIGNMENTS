import { createRoot } from "react-dom/client";
import React from "react";

let box = document.getElementById('root');

let Header = () => {
  return(
   <div>
    <h1>HELLO</h1>
    <h3>WELCOME TO MY WEB</h3>
   </div>
  )
}

let Body = () => {
  return(
   <div>
    <img src="/vite.svg" alt="" />
    <h1>MAIN CONTENT :</h1>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum velit odit culpa aliquam. Accusantium excepturi reiciendis esse saepe molestiae voluptate!</p>
   </div>
  )
}

let Footer = () => {
  return(
   <div>
    <h1>FOOTER</h1>
    <h3>CREATED BY M.SUFIYAN</h3>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum velit odit culpa aliquam. Accusantium excepturi reiciendis esse saepe molestiae voluptate!</p>
   </div>
  )
}

createRoot(box).render(
  <div>
  <Header/>
  <br/>
  <Body/>
  <br/>
  <Footer/>
</div>
)