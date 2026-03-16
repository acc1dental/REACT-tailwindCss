import React from 'react'

const End = () => {
  return (
    <div className="w-[100%] h-[386px] bg-[#03344F] py-[50px] px-[120px] flex gap-[23px]">

        <div className="left">
            <h1 className='font-bold text-[24px] text-white'>Beauty Care</h1>
            <p className='font-[400] text-[16px] leading-[35px] pt-[35px] pb-[20px] text-white'>Do eiusmod tempor incididunt ut labore et <br />dolore magna aliqua. Ut enim ad minim veniam, <br />quis nostrud exercitation ullamco laboris.</p>
            <h1 className='font-bold text-[24px] text-white'>Follow Us</h1>
        </div>

        <div className="right">
            <h1 className='font-bold text-[24px] text-white'>Instagram Shop</h1>
            <div className="flex gap-[20px] py-[23px]">
                <img src="./public/end1.jpg" alt="" />
                <img src="./public/end2.jpg" alt="" />
                <img src="./public/end3.jpg" alt="" />
                <img src="./public/end4.jpg" alt="" />

            </div>
        </div>
    </div>
  )
}

export default End