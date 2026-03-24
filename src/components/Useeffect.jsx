import { useEffect, useState } from "react";

const Useeffect = () => {
  const [showPopUp, setShowPopUp] = useState(false);

  useEffect(() => {
    setTimeout(() => {
        setShowPopUp(true)
    }, 5000);
  }, [])

  
  

  return (
    <div className="relative flex items-center justify-center min-h-screen w-full">
      <p className="text-4xl text-yellow-400 font-bold text-center">
        Useeffect
      </p>
      {showPopUp && (
        <div className="absolute inset-0 w-full h-screen bg-black/70 flex flex-col items-center justify-center">
          <div className="relative w-2/5 h-1/2 bg-white p-10 rounded-2xl flex flex-col gap-5 items-center justify-center">
            <button onClick={()=>{setShowPopUp(false)}} className="absolute top-5 right-5 font-bold text-xl text-black">X</button>
            <p className="text-lg text-black font-semibold">
              PopUp showing after
            </p>
            <p className="text-6xl text-black font-semibold">5</p>
            <p className="text-lg text-black font-semibold">seconds</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Useeffect;
