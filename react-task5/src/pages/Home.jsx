import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from '../pages/Home.module.css'

const Home = () => {
  const navigate=useNavigate()
  return (

    <div className={styles.container}>
      <h1>Welcome to Tifstay</h1>
      <p>Find the best PGs and Tiffin services</p>
      <div className={styles.buttons}>
      <button onClick={()=>navigate("/pg")}>Explore PGs</button>
      

     
      <button onClick={()=>navigate("/tiffin")}>Find Tiffin</button>
     </div>
    </div>
  )
}

export default Home