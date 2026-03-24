// import React from 'react'
// import Button from './Button'

// // const Hero = () => {
// //   function displayHeroMsg(){
// //     console.log('clicked from hero')
// //   }

// //   return (
// //       <div className='min-h-screen flex flex-col gap-10 justify-center items-center'>
// //       <p className="text-4xl font-bold text-green-500">Welcome to our Barber Shop</p>
// //       <Button link={'https://fb.com'} handleClick={displayHeroMsg} style="bg-slate-700 rounded-none" text="hero" />
// //    </div>
// //   )
// // }

// // export default Hero

// import React from 'react'
// import Button from './Button'

// const Hero = () => {
// function displayHeroMsg(){
//   console.log('click from hero')

// }
//   return (
//      <div className='h-20 bg-amber-300'>
//       <p className='text-4xl font-bold text-green-400 text-center'>Welcome to our Barber Shop</p>
//       <Button link={'https://fb.com'} handleClick={displayHeroMsg} style="bg-slate-700 rounded-none" text="hero" />
//     </div>
//   )
// }

// export default Hero

import React from "react";

const Hero = () => {
  const loggedIn = true;
  const isStudent=true

  return (
    <div className="font-bold">
      {/* {loggedIn ? ( */}
        {/* <p className="font-bold">Welcome to our site</p> */}
      {/* ):( */}
        {/* <p className="font-bold">incorrect password</p> */}
      {/* /* )} */}



 <div>
  { isStudent && (
     <p className="font-bold text-4xl justify-center">I am student</p>
  )
  }


 </div>

    </div>


  );
};



export default Hero;
