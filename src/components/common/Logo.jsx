import React from 'react'
import './Logo.css'

const Logo = () => {
  return (
    <a href='#' className='logo'>
  
        <img src="/images/logo_bl.svg" className='logo_bl' alt="" />
        <img className='logo_wh' src="/images/logo_wh.svg" alt="" />
    </a>
  )
}

export default Logo