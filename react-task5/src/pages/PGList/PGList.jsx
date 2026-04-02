import React from 'react'
import { useNavigate } from 'react-router-dom'
import pgData from '../../data/pgData';
import styles from '../PGList/PGList.module.css'


const PGList = () => {
  const navigate= useNavigate();
  
  return (
    <div className={styles.pgcontainer}>
      <h1 className={styles.pgtitle}>PG Listings</h1>
      <div className={styles.pggrid}>
      {
        pgData.map((pg)=>(
          <div key={pg.id} className={styles.pgcard}>
            <h2 className={styles.pgname}>{pg.name}</h2>
            <p>{pg.price}</p>
            <button className={styles.pgbtn} onClick={()=>navigate(`/pg/${pg.id}`)}>View Details</button>
          </div>
        ))
      }
    </div>
    </div>
  )
}

export default PGList