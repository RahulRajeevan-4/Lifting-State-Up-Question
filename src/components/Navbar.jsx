import React from 'react'
import styles from "./Navbar.module.css"

const Navbar = () => {
  return (
    <div className={styles.nav}>
      <span>Navbar</span>
      <span>Viewing : item</span>
     {/* If no item is clicked default value should be Dashboard */} 
    </div>
  )
}

export default Navbar
