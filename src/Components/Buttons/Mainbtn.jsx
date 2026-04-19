import React from 'react'
import { Link } from 'react-router-dom'

function Mainbtn({className ='',text, to="#", }) {
  return (
    <>
      <Link className={`main-btn ${className}`}>
      {text}
      </Link>
    </>
  )
}

export default Mainbtn
