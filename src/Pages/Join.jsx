import React from 'react'

const Join = () => {
  return (
    <div className="w-[100%] h-[363px] bg-[#F2F5FF] flex flex-col items-center justify-center ">
        <div className="text-center">
            <h1 className='font-bold text-[32px] text-[#333333] '>Join Our Mailing List</h1>
            <p className='font-[400] text-[20px] leading-[39px] text-[#666666]'>Sign up to receive inspiration, product updates, <br />and special offers from our team.</p>
        </div>
        <div className="pt-[50px]">
            <form className='' action="">
                <input className='w-[486px] h-[70px] bg-white pl-[25px] font-[400] text-[16px] border-[#011C42] rounded-[5px] focus:outline-none ' placeholder='@gmail.com' type="email" />
                <button className='w-[153px] h-[70px] bg-[#054C73] text-white font-bold text-[16px] rounded-[5px]'>Submit</button>
            </form>
        </div>
    </div>
  )
}

export default Join