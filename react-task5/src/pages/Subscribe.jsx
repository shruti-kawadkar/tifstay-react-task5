import React from 'react'
import { useSearchParams } from 'react-router-dom'
import styles from '../pages/Subscribe.module.css'

const Subscribe = () => {
  const [searchParams]=useSearchParams();
  const plan=searchParams.get("plan")
    return (
    <div className={styles.container} >
      <h1>Subscribe Page</h1>
      <h2>Selected Plan: {plan}</h2>
      <form className={styles.form}>
        <input type='text' placeholder='Enter Name' /> <br /><br />
        <input type='text' placeholder='Enter Phone' /> <br /><br />
        <button className={styles.btn} type='submit'>Confirm Subscription</button>
      </form>
    </div>
  )
}

export default Subscribe