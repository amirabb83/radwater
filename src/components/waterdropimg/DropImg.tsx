"use client";
import { Iinfo } from "../work/work";

export default function DropImage({id , src , title}:Iinfo) {
  return (
    <div className=" w-[400px] h-[550px] rounded-b-full border-4  bg-blue-700 text-white p-5" >
      <div className="drop-svg-wrapper space-y-15 ">
        <div>
          <p className="text-center text-3xl font-vazir ">
            {title}
          </p>
        </div>
        <div className="ml-15 mb-0 ">
          <svg
          
          viewBox="0 0 400 450"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shape"
        >
          <defs>
            <clipPath id="dropClip" >
              <path
              
                d="
                  M160,0
                  C140,60 20,180 20,260
                  C20,340 100,400 160,400
                  C220,400 300,340 300,260
                  C300,180 180,60 160,0
                  Z
                "
              />
            </clipPath>
          </defs>

          <image 
          className="bg-center"
            href={src}
            width="300"
            height="450"
            clipPath="url(#dropClip)"
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>
        </div>
      </div>

    </div>
  );
}
