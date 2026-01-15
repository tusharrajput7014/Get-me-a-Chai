"use client"
import React from 'react'
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';



import Image from 'next/image'

const Dashboard = () => { 
    const { data: session,status } = useSession();

    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
        }
    }, [status, router]);

    if (status === "loading") {
      return <div>Loading...</div>;
    }

    const email = session?.user?.email.replace('@gmail.com', '');

  return (

    <>
      <div className='relative flex '>
        <Image className='profile rounded-3xl border-black border-8 left-4 top-4 relative'   src='/3152233.jpeg' width={210} height={210} alt='profilePic'></Image> 
        
        <div className='profile-id relative flex flex-col items-center leading-6.5 m-10'>
        <h1 className='font-bold mt-4 text-2xl '>Welcome {email}</h1>
        <p className='text-gray-400'> <span>5000 Members </span>|<span> 200 Posts</span></p>
        {/* <button className='bg-blue-950 text-white rounded-lg px-4 py-2 m-2 hover:bg-blue-800'>Join For free</button>
        <button className='bg-gray-200 text-black rounded-lg px-4 py-2 m-2 hover:bg-gray-300'>See Membership option</button> */}
        <Link href={`/${email}`} className='bg-blue-500 text-white px-4 py-2 rounded-md m-2 hover:bg-blue-700'>Go to Profile</Link>
          </div>
      </div>


      <div>
        <h2 className='font-bold text-2xl mt-10 ml-5'>Enter Your Credentials</h2>



        <form action="">
          <label className='font-bold text-lg m-2'>Name</label>
          <input className='border border-gray-300 rounded-lg px-4 py-2 m-2' type='text' placeholder='Enter your name' />

          <label className='font-bold text-lg m-2'>Email</label>
          <input className='border border-gray-300 rounded-lg px-4 py-2 m-2' type='email' placeholder='Enter your email' />

          <label className='font-bold text-lg m-2'>Password</label>
          <input className='border border-gray-300 rounded-lg px-4 py-2 m-2' type='password' placeholder='Enter your password' />

          <button className='bg-blue-950 text-white rounded-lg px-4 py-2 m-2 hover:bg-blue-800'>Submit</button>
        </form>

      </div>
    </>
  )
}

export default Dashboard
