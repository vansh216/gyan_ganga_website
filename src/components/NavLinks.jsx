import React from 'react'
import { Link } from 'react-scroll'



const NavLinks = ({ link, name, className = "" }) => {
  return (
    <Link
      activeClass="text-amber-400"
      to={link}
      spy={true}
      smooth={true}
      offset={-64}
      duration={500}
      className={`text-blue-100 hover:text-amber-300 transition-colors duration-200 cursor-pointer ${className}`}
    >
      {name}
    </Link>
  )
}

export default NavLinks