import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
   <nav className={styles.container}>
    
    <h1>Tifstay</h1>
    <div className={styles.link}>
    <NavLink to="/" className={styles.onelink}>Home</NavLink>
     <NavLink to="/pg" className={styles.onelink}>PG</NavLink>
      <NavLink to="/tiffin" className={styles.onelink}>Tiffin</NavLink>
      </div>
   </nav>
  )
}

export default Navbar