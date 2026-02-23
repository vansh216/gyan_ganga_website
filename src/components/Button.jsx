import React from 'react'
import { Link } from 'react-router-dom'

const Button = () => {
  return (
    <div>
      <div  className="text-base sm:text-lg md:text-xl animate-bounce  font-semibold p-4 text-gray-100 
                   bg-linear-to-r from-yellow-300 to-yellow-500
                    w-full max-w-[250px] text-center py-2 rounded-md
                   transition-all duration-300 hover:scale-105 hover:from-yellow-500 hover:to-yellow-300 hover:text-purple-950 cursor-pointer">
        <button className='cursor-pointer'>
        <Link to='/Admission'> Addmission</Link> 
        </button>
      </div>
    </div>
  )
}

export default Button
