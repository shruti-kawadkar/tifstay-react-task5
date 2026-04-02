import React from 'react'
import { useNavigate } from 'react-router-dom'

import tiffinData from '../../data/tiffinData';
import styles from '../TiffinList/TiffinList.module.css'

const TiffinList = () => {
  const navigate=useNavigate();
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Tiffin Services</h1>
       <div className={styles.grid}>
      {
      
        tiffinData.map((item)=>(
          <div className={styles.card} key={item.id}>
            <h2 className={styles.name}>{item.name}</h2>
            <p className={styles.price}>Price: Rs{item.price}</p>

            <button className={styles.btn} onClick={()=>navigate(`/tiffin/${item.id}`)}>
              View Details
            </button>
          </div>
        
        ))
      }
      </div>
    </div>
  )
}

export default TiffinList