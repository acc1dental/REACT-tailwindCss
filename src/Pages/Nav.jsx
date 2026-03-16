import React from 'react'

const Nav = () => {
  return (
    <nav className="flex w-[100%] h-[100px] px-[100px] py-[30px] justify-between items-center bg-white text-[]" >
        <h1 className='text-[#054C73] text-[34px] font-bold '>Furniture</h1>
        <ul className='flex gap-[100px] hover:underline-offset-1  '>
            <li className='font-semibold text-[#333333] hover:scale-105 '><a href="">Home</a></li>
            <li className='font-semibold text-[#333333] hover:scale-105'><a href="">Services</a></li>
            <li className='font-semibold text-[#333333] hover:scale-105'><a href="">Doctors</a></li>
            <li className='font-semibold text-[#333333] hover:scale-105'><a href="">Products</a></li>
            <li className='font-semibold text-[#333333] hover:scale-105'><a href="">Gallery</a></li>

        </ul>

    </nav>
  )
}

export default Nav