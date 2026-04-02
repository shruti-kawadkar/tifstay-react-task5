import React from 'react'
import tiffinData from '../../data/tiffinData';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './TiffinDetail.module.css'

const TiffinDetail = () => {
  const {id} =useParams();
    const navigate=useNavigate();
    const tiffin=tiffinData.find((item)=>item.id.toString()===id);
    if(!tiffin){
      return <h1 className={styles.notfound}>Tiffin not found</h1>;
    }
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{tiffin.name}</h1>
     <p className={styles.price}>Price: Rs{tiffin.price}</p>
     <p className={styles.area}>Area: {tiffin.area}</p>
     <h3 className={styles.subtitle}>Plans:</h3>
     <div className={styles.plans}>
     {
      tiffin.plans.map((plan, index)=>(
        <button className={styles.btn} key={index} onClick={()=>navigate(`/subscribe?plan=${plan.toLowerCase()}`)}>Subscribe {plan}</button>
      ))
     }
     </div>
     <br /> <br />
     <button className={styles.back} onClick={()=>navigate(-1)}>Back</button>
    </div>
  )
} 

export default TiffinDetail