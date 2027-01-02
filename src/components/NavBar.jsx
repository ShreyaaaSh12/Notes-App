import React from 'react'
import { NavLink } from 'react-router-dom'
const NavBar = () => {
  return (
    <div className='flex flex-row gap-10 mx-auto justify-evenly text-purple-300 mb-10 text-5xl font-extrabold my-4 '>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/notes">Notes</NavLink>
    </div>
  )
}

export default NavBar