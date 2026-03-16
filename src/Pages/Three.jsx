import React from 'react'

const Three = () => {
  return (
    <div className=" bg-[#F2F5FF] text-[#333333] w-[100%] h-[150px] px-[100px] py-[45px] flex justify-between items-center">

        <div className="flex gap-[10px] items-center">
            <div className="img">
                <img src="./public/truck.png" alt="" />
            </div>
            <div className="text">
                <h1 className=' font-semibold text-[24px]'>Free Delivery</h1>
                <p>Lorem ipsum dolor sit amet.</p>
            </div>

        </div>

        <div className="flex gap-[10px] items-center">

            <div className="img">
                <img src="./public/truck.png" alt="" />
            </div>
            <div className="text">
                <h1 className=' font-semibold text-[24px]'>Support 24/7</h1>
                <p>Lorem ipsum dolor sit amet.</p>
            </div>

        </div>

        <div className="flex gap-[10px] items-center">
            <div className="img">
                <img src="./public/truck.png" alt="" />
            </div>
            <div className="text">
                <h1 className=' font-semibold text-[24px]'>100% Authentic</h1>
                <p>Lorem ipsum dolor sit amet.</p>
            </div>

        </div>

    </div>
  )
}

export default Three