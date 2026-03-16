import React from 'react'

const Hero = () => {
  return (
    <div className="w-[100%] h-[629px] relative bg-amber-300 bg-[url('/hero.jpg')] bg-center bg-cover">
        <div className=" w-[645px] h-[445px] bg-[#DFE9F4] rounded-[10px] absolute right-[90px] top-[105px] py-[37px] px-[39px]">
            <p className='font-semibold text-[16px] tracking-[3px]'>New Arrival</p>
            <h1 className='text-[52px] leading-[65px] font-bold text-[#054C73] py-[20px]'>Discover Our <br />New Collection</h1>
            <p className='text-[18px] leading-[39px] font-[500] text-[#333333] pb-[30px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut <br />elit tellus, luctus nec ullamcorper mattis.</p>
            <button className='w-[230px] h-[70px] cursor-pointer rounded-[50px] bg-[#054C73] text-white font-bold text-[16px] hover:scale-105 duration-100'>BUY NOW</button>
        </div>
    </div>
  )
}

export default Hero