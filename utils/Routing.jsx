import React from 'react'
import { Route, Routes } from "react-router-dom";
import Homerouting from "../Component/Homerouting";
import User from "../Component/User";
import About from "../Component/About"
import Userdetails from '../Component/Userdetails';

function Routing() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Homerouting />}></Route>
        <Route path="/user" element={<User />}>
        <Route path="/user/:name" element={<Userdetails />}></Route>
        </Route>
       
        <Route path="/about" element={<About />}></Route>
      </Routes>
    </div>
  )
}

export default Routing
