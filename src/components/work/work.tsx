import React from 'react'
import DropImage from '../waterdropimg/DropImg'
 
 export interface Iinfo {
  id: string,
  src: string,
  title: string
}
export default function Work() {
  const infoDrop: Iinfo[] = [
    {id : '1' , src: '/work/dstgah.jpg' , title: "صنعتی"},
    {id : '1' , src: '/work/dstgah2.jpg' , title: "نیمه صنعتی"},
    {id : '1' , src: '/work/dstgah3.jpg' , title: "خانگی"}
  ]
  
  
  return (
    <div className='bg-[url("/work/droplets-blue-background-water-drops-3840x2160-1747.jpg")] bg-center bg-no-repeat bg-cover h-screen bg-fixed mt-10 p-10' >
      <h1 className='font-vazir text-center pt-10 text-4xl text-white mb-8'>کار با انواع دستگاه های</h1 >
      <div className='flex items-center justify-center gap-5'>
      {infoDrop.map((item:Iinfo) =>(
        <DropImage key={item.id} {...item} />
      ) )}
 
      </div>
    </div>
  )
}
