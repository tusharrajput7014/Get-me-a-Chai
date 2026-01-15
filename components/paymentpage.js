"use client"

import React from 'react'
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Image from 'next/image'

const Paymentpage = () => {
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



    return(
    <>
    <div>

    </div>
    </>
    )
}

export default Paymentpage