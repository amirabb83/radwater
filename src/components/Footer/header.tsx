import React from 'react'
export default function Header() {
    return (
        <header className="bg-[url('/footer/footer.jpg')] dark:bg-[url('/footer/darkheader.jpg')]  w-screen h-[100vh] mt-0 bg-center bg-no-repeat bg-cover fade-out-bottom flex justify-center items-center bg-fixed ">
            <h2 className='font-vazir text-2xl md:text-3xl'>با رادواتر، طعم <span className='text-blue-700'>آب</span> عجیب خوبه!</h2>
        </header>
    )
}
