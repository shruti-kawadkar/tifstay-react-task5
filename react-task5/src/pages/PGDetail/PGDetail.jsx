import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import pgData from '../../data/pgData';
import styles from '../PGDetail/PGDetail.module.css'



const PGDetail = () => {
  const {id} =useParams();
  const navigate=useNavigate();
  const pg=pgData.find((item)=>item.id===Number(id));
  if(!pg){
    return <h1 className={styles.pgnotfound}>PG not found</h1>;
  }
  console.log(id);
  return (
    <div className={styles.pgdetailcontainer}>
     <h1>{pg.name}</h1>
     <p className={styles.price}>Price: Rs{pg.price}</p>
<p className={styles.area}>Area: {pg.area}</p>
<p className={styles.roomtype}>Roomtype: {pg.roomType}</p>
<p className={styles.rating}>{pg.rating}</p>
     <p className={styles.description}>{pg.description}</p>

     <h3 className={styles.amenities}>Amenities:</h3>
     <ul>
      {
        pg.amenities.map((a, index)=>(
          <li key={index}>{a}</li>
        ))
      }
     </ul>

     <button  className={styles.btn}onClick={()=>navigate(-1)}>Back</button>
    </div>
  )
}

export default PGDetail