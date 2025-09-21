import React from 'react'
import Buttons from './Buttons';
import picture from '../assets/images/avatar-jessica.jpeg'
function Profile() {
  return (
    <div className="max-w-sm mx-auto">
      <div className=" bg-[hsl(0,0%,12%)] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
       <div className="flex justify-center mt-4 ">
        <img
          className="mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0"
          src={picture}
          alt="Card Image"
        />
        </div>
        <div className="p-4 m-3 ">
          <h1 className="font-semibold text-xl text-[hsl(0,0%,100%)] text-center">Jessica Randall</h1>
          <h4 className=" text-[hsl(75,94%,57%)] text-xs text-center">London, United Kingdom </h4>
          <p className="mt-5 text-center text-[hsl(0,0%,100%)] text-sm">
           "Front-end developer and avid reader"
          </p>
         <Buttons title="Github"/>
         <Buttons title="Frontend mentor"/>
         <Buttons title="linkedin"/>
         <Buttons title="twitter"/>  
         <Buttons title="instagram"/>  

        </div>
      </div>
    </div>
  );
}

export default Profile