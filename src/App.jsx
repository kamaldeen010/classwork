// // import Navbar from './components/Navbar'
// // import Hero from './components/Hero'
// // import Footer from './components/Footer'

// // const App = () => {
// //   return (
// //     <div>
// //       <Navbar />
// //       <Hero />
// //       <Footer />
// //     </div>
// //   )
// // }

// // export default App

// // import { useEffect, useState } from "react"

// // const App = () => {
// //   const [count, setCount] = useState(0)

// //   const decrement = ()=>{
// //     if(count <= 0){
// //       setCount(0)
// //     }else {
// //       setCount(count - 1)
// //     }
// //   }

// //   const increment = ()=>{
// //     setCount(count + 1)
// //   }

// //   const reset = () =>{
// //     setCount(0)
// //   }

// //   return (
// //   <div className="flex flex-col gap-5 items-center justify-center min-h-screen w-full">
// //       <div className="text-6xl font-bold">{count}</div>
// //       <div className="flex gap-5">
// //         <button onClick={decrement} className="py-1.5 px-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white">-</button>
// //         <button onClick={reset} className="py-1.5 px-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white">Reset</button>
// //         <button onClick={increment} className="py-1.5 px-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white">+</button>
// //       </div>
// //     </div>
// //   )
// // }

// import React, { useEffect, useState } from "react";

// const App = () => {

//   const [color, setColor] = useState("B");

//   const [colors, setColors] = useState("bg-black");

//   useEffect(() => {
//     document.title = `barbershop ${color}`;
//   }, [color]);

//   const red = () => {
//     setColor("RED");
//     setColors("bg-red-600");
//   };

//   const blue = () => {
//     setColor("BLUE");
//     setColors("bg-blue-600");
//   };

//   const yellow = () => {
//     setColor("YELLOW");
//     setColors("bg-yellow-600");
//   };

//   const green = () => {
//     setColor("GREEN");
//     setColors("bg-green-600");
//   };

//   const reset = () => {
//     setColor("RESET");
//     setColors("bg-orange-600");
//   };

//   return (
//     <div>
//       <button
//         className={`${colors}  rounded-full bg-black w-30 h-30 text-white ml-130 mt-5 text-3xl font-bold`}
//       >
//         {color}
//       </button>
//       <div className="flex justify-around mt-30">
//         <button onClick={red} className="bg-red-600 px-15 rounded-md">
//           RED
//         </button>
//         <button onClick={blue} className="bg-blue-600 px-15 rounded-md">
//           BLUE
//         </button>
//         <button onClick={yellow} className="bg-yellow-600 px-15 rounded-md">
//           YELLOW
//         </button>
//         <button onClick={green} className="bg-green-600 px-15 rounded-md">
//           GREEN
//         </button>
//       </div>
//       <button
//         onClick={reset}
//         className="bg-orange-600 px-15 rounded-md ml-130 mt-30"
//       >
//         RESET
//       </button>
//     </div>
//   );
// };

// export default App;


import React from 'react'
import Consume from './components/Consume'
import Form from './components/Form'
// import Useeffect from './components/Useeffect'

const App = () => {
  return (
    <div>
      {/* <Useeffect /> */}
      {/* <Consume /> */}
      <Form />
    </div>   
  )                                                                  
}

export default App


