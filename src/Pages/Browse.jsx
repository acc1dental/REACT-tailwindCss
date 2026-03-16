import React from 'react'

const Browse = () => {
  return (
    <div className="w-[100%] h-auto px-[100px] flex flex-col items-center pb-[60px] broder-bottom-[1px] broder-bottom-[#D7D6D6]">

        <div className="pt-[60px] bg-white text-center ">
            <h1 className='font-bold text-[32px] text-[#333333]'>Browse The Range</h1>
            <p className='py-[20px] font-[400] text-[20px] text-[#666666]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="gap-[20px] flex pt-[50px] items-center justify-center">

            <div className="box">

                <img className='pb-[30px] duration-100 hover:scale-103' src="./public/browse1.png" alt="" />
                <h1 className='text-center font-semibold text-[24px] text-[#333333]'>Dining</h1>
            </div>

            <div className="box">

                <img className='pb-[30px] duration-100 hover:scale-103' src="./public/browse2.png" alt="" />
                <h1 className='text-center font-semibold text-[24px] text-[#333333]'>Living</h1>
            </div>

            <div className="box">

                 <img className='pb-[30px] duration-100 hover:scale-103' src="./public/browse3.png" alt="" />
                 <h1 className='text-center font-semibold text-[24px] text-[#333333]'>Bedroom</h1>

            </div>

        </div>
    </div>
  )
}

export default Browse