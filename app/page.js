
"use client";
import Image from "next/image";
import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";

import { useSession,signIn,signOut } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();  

  return (
   <>

  <div className="relative">
    <div className="relative z-10 flex h-full flex-col   items-center px-4">
      <div className="max-w-3xl text-center my-40">
        <div className="mb-8 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl text-slate-200 flex   pl-10">

          Get Me A
          <span className="text-sky-900 flex  px-5"> Chai <img className="mx-5 m-2 rounded-2xl" src="/icons8-tea.gif" alt="Chai" width={56} height={56} /></span>
        </div>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-500">
          Crowdfunding platform for Creators. Fund your favorite Creators with a cup of Chai.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="rounded-lg px-6 py-3 font-medium bg-sky-900 text-white hover:bg-sky-800">
            Get Started
          </button>
          <button className="rounded-lg border px-6 py-3 font-medium border-slate-200 bg-white text-slate-900 hover:bg-slate-50">
            Learn More
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-b from-transparent to-blue-950        w-[99vw] h-0.5"></div>



      <div className="text-slate-200 mt-10 mb-10   text-center item-center   justify-center">
        <p className="text-2xl font-bold">Join the Chai revolution!</p>
        <div className="flex mt-10 gap-10 ">
          <div className="items-center justify-center  ">
            <img src="/icons8-tea.gif" alt="Chai" className="mx-auto   rounded-2xl" width={56} height={56} />
            <p className="font-bold m-2">Fans want to help</p>
            <p>Support your favorite creators by contributing to their projects and initiatives.</p>
          </div>
          <div className="items-center justify-center ">
            <img src="/icons8-tea.gif" alt="Chai" className="mx-auto   rounded-2xl" width={56} height={56} />
            <p className="font-bold m-2">Fans want to help</p>
            <p>Support your favorite creators by contributing to their projects and initiatives.</p>
          </div>
          <div className="items-center justify-center ">
            <img src="/icons8-tea.gif" alt="Chai" className="mx-auto   rounded-2xl" width={56} height={56} />
            <p className="font-bold m-2">Fans want to help</p >
            <p>Support your favorite creators by contributing to their projects and initiatives.</p>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b from-transparent to-blue-950   w-[99vw] h-0.5"></div>



      <div className="text-slate-200 mt-10 mb-10   text-center item-center   justify-center">
        <p className="text-2xl font-bold">Learn More about us</p>
        <div className="flex mt-10 gap-10 ">
       <iframe width="560" height="315" src="https://www.youtube.com/embed/qhfRiayViUE?si=BcKJbbXJIdUjmVkZ" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  </div>
  </>
  );
}
