import React from 'react'

const Collect = () => {
  return (
    <div className="w-[100%] h-auto px-[100px] flex flex-col items-center pb-[60px] ">

        <div className="pt-[60px] bg-white text-center ">
            <h1 className='font-bold text-[32px] text-[#333333]'>Inspiration Collection</h1>
            <p className='py-[20px] font-[400] text-[20px] text-[#666666]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="gap-[40px] flex">
            <img className='pt-[88px]' src="./public/col1.png" alt="" />
            <img className='pt-[50px]' src="./public/col2.png" alt="" />
            <img className='pt-[88px]' src="./public/col3.png" alt="" />

        </div>
    </div>
  )
}

export default Collect