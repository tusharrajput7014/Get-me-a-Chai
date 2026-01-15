import React from 'react'




import Image from 'next/image'

const Username = async ({params}) => { 

  const username =await params.username.replace("%20"," ");
  return (
    <>
    <div className='relative'>


      <Image className="w-full h-full relative" src='/Pixel Art Windmill In Forest.gif' width={1000}      height={350} alt='IMG'></Image>

      <div className='profile-id relative       -top-24 flex flex-col items-center leading-6.5'>
        <Image className='profile rounded-3xl border-black border-8'   src='/3152233.jpeg' width={210} height={210} alt='profilePic'></Image>
        <p className='font-bold mt-4 text-2xl'>{username}</p>
        <p>New Developer trying to achive big things by taking small steps</p>
        <p className='text-gray-400'> <span>5000 Members </span>|<span> 200 Posts</span></p>
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md m-2 hover:bg-blue-700'>Join For free</button>
        <button className='bg-gray-300 text-black px-4 py-2 rounded-md m-2 hover:bg-gray-400'>See Membership option</button>

        <div className='bg-transparent  border-black  bg-filter-20 flex '> 


          <div  className=' bg-[rgba(0,166,255,0.07)] w-3xl m-4 p-5 backdrop-blur-[2px] rounded-2xl '><h2 className='font-bold text-2xl   m-5'>Message</h2>
          <p className='m-5'>Hello guys</p>
          <p className='m-5'>Hello guys</p>
          <p className='m-5'>Hello guys</p>
          <p className='m-5'>Hello guys</p>
          </div>

          <div className=' bg-[rgba(0,166,255,0.07)] w-xl m-4 p-5 backdrop-blur-[2px] rounded-2xl '><h2 className='font-bold text-2xl m-5'>Make a Payment</h2>
          <p className='m-5'>To make a payment, please click the button below to proceed to our secure payment gateway. We accept various payment methods including credit/debit cards, PayPal, and bank transfers. If you encounter any issues during the payment process, feel free to contact our support team for assistance. Thank you for your support!</p>

          <form action="">
          <input className='border border-gray-300 rounded-lg px-4 py-2 m-2' type='number' placeholder='Enter Amount' />
          <input className='border border-gray-300 rounded-lg px-4 py-2 m-2' type='text' placeholder='Enter Message' />
          <button className='bg-blue-950 text-white rounded-lg px-4 py-2 m-2 hover:bg-blue-800'>Make Payment</button>
          </form>
        </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Username
