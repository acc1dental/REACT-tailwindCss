import React from 'react'

const Beauty = () => {
  return (
    <div className="w-[100%] h-[875px] px-[100px] flex justify-between items-center bg-[#F2F5FF] relative">
        <div className="w-[50%]">
            <h1 className=' font-bold text-[32px] text-[#333333]'>Beautify Your Space</h1>
            <p className='font-[400] text-[20px] leading-[39px] pt-[20.09px] pb-[30.14px]'>Do eiusmod tempor incididunt ut labore et <br /> dolore magna aliqua. Ut enim ad minim veniam, <br /> quis nostrud exercitation ullamco laboris.</p>
            <button className='w-[228px] h-[68px] rounded-[50px] bg-[#054C73] text-white font-bold text-[16px]'>LEARN MORE</button>
        </div>

        <div className="w-[372px] h-[373px] absolute top-[250px] right-[135px] bg-[#09513B] rounded-[50%]"></div>


        <div className="absolute top-[60px] right-[203px]">
            <img src="./public/beauty.png" alt="" />
        </div>


    </div>
  )
}

export default Beauty