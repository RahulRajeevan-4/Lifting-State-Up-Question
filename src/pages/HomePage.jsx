import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Main from '../components/Main'
import Footer from '../components/Footer'
import style from "./HomePage.module.css"

const HomePage = () => {
  let [item,setItem]=useState();
  return (
    <div className={style.homePageLayout}>
      <Navbar item={item}/>
      <Sidebar setItem={setItem}/>
      <Main item={item}/>
      <Footer/>
    </div>
  )
}

export default HomePage
