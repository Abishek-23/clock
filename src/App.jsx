// "use client"

// import { useState, useEffect } from "react"

// export default function App() {
//   const [time, setTime] = useState(new Date())

//   useEffect(() => {
//     // Update every 100ms for smoother second hand movement
//     const timer = setInterval(() => setTime(new Date()), 100)
//     return () => clearInterval(timer)
//   }, [])

//   const seconds = time.getSeconds()
//   const minutes = time.getMinutes()
//   const hours = time.getHours()
//   const milliseconds = time.getMilliseconds()

//   // More precise calculations for smoother movement
//   const secondDeg = (seconds + milliseconds / 1000) * 6 // 360/60
//   const minuteDeg = minutes * 6 + seconds * 0.1 // smooth minute hand
//   const hourDeg = (hours % 12) * 30 + minutes * 0.5 // smooth hour hand

//   // Generate hour markers
//   const hourMarkers = Array.from({ length: 12 }, (_, i) => (
//     <div
//       key={i}
//       className="absolute w-1 h-8 bg-pink-800 origin-bottom"
//       style={{
//         transform: `rotate(${i * 30}deg) translateY(-140px)`,
//         transformOrigin: "center 140px",
//       }}
//     />
//   ))

//   // Generate minute markers
//   const minuteMarkers = Array.from({ length: 60 }, (_, i) => {
//     if (i % 5 !== 0) {
//       // Skip hour positions
//       return (
//         <div
//           key={i}
//           className="absolute w-0.5 h-4 bg-pink-600 origin-bottom opacity-60"
//           style={{
//             transform: `rotate(${i * 6}deg) translateY(-146px)`,
//             transformOrigin: "center 146px",
//           }}
//         />
//       )
//     }
//     return null
//   })

//   return (
//     <div className="flex justify-center items-center min-h-screen relative overflow-hidden">
//       {/* Sakura Background */}
//       <div
//         className="absolute inset-0 bg-gradient-to-br from-pink-100 via-pink-200 to-rose-300"
//         style={{
//           backgroundImage: `
//             radial-gradient(circle at 20% 30%, rgba(255, 182, 193, 0.4) 0%, transparent 50%),
//             radial-gradient(circle at 80% 20%, rgba(255, 192, 203, 0.3) 0%, transparent 50%),
//             radial-gradient(circle at 40% 70%, rgba(255, 182, 193, 0.3) 0%, transparent 50%),
//             radial-gradient(circle at 90% 80%, rgba(255, 192, 203, 0.4) 0%, transparent 50%),
//             radial-gradient(circle at 10% 90%, rgba(255, 182, 193, 0.3) 0%, transparent 50%)
//           `,
//         }}
//       />

//       {/* Clock Container */}
//       <div className="relative flex justify-center items-center">
//         {/* Clock Face */}
//         <div className="w-80 h-80 rounded-full bg-gradient-to-br from-white to-pink-50 shadow-2xl border-4 border-pink-200 relative flex justify-center items-center">
//           {/* Hour Markers */}
//           {/* <div className="absolute inset-0 flex justify-center items-center">{hourMarkers}</div> */}

//           {/* Minute Markers */}
//           {/* <div className="absolute inset-0 flex justify-center items-center">{minuteMarkers}</div> */}

//           {/* Hour Numbers */}
//           <div className="absolute inset-0 flex justify-center items-center">
//             {Array.from({ length: 12 }, (_, i) => (
//               <div
//                 key={i}
//                 className="absolute text-2xl font-bold text-pink-800 select-none"
//                 style={{
//                   transform: `rotate(${i * 30}deg) translateY(-120px) rotate(${-i * 30}deg)`,
//                   transformOrigin: "center 120px",
//                 }}
//               >
//                 {i === 0 ? 12 : i}
//               </div>
//             ))}
//           </div>

//           {/* Clock Hands Container - centered positioning */}
//           <div className="absolute inset-0 flex justify-center items-center">
//             {/* Hour Hand */}
//             <div
//               className="absolute w-2 bg-gradient-to-t from-pink-800 to-pink-600 origin-bottom rounded-full shadow-lg transition-transform duration-1000 ease-out z-30"
//               style={{
//                 height: "80px",
//                 transform: `rotate(${hourDeg}deg)`,
//                 transformOrigin: "center bottom",
//                 bottom: "50%",
//               }}
//             />

//             {/* Minute Hand */}
//             <div
//               className="absolute w-1.5 bg-gradient-to-t from-pink-700 to-pink-500 origin-bottom rounded-full shadow-lg transition-transform duration-700 ease-out z-20"
//               style={{
//                 height: "110px",
//                 transform: `rotate(${minuteDeg}deg)`,
//                 transformOrigin: "center bottom",
//                 bottom: "50%",
//               }}
//             />

//             {/* Second Hand */}
//             <div
//               className="absolute w-0.5 bg-gradient-to-t from-rose-600 to-rose-400 origin-bottom rounded-full shadow-lg z-40"
//               style={{
//                 height: "130px",
//                 transform: `rotate(${secondDeg}deg)`,
//                 transformOrigin: "center bottom",
//                 bottom: "50%",
//                 transition: seconds === 0 ? "none" : "transform 0.1s ease-out",
//               }}
//             />

//             {/* Center Circle */}
//             <div className="absolute w-6 h-6 rounded-full bg-gradient-to-br from-pink-600 to-rose-700 shadow-lg z-50 border-2 border-white">
//               <div className="w-full h-full rounded-full bg-gradient-to-br from-pink-400 to-pink-600 opacity-80" />
//             </div>
//           </div>

//           {/* Digital Time Display */}
//           <div className="absolute bottom-16 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-pink-200">
//             <span className="text-pink-800 font-mono text-sm font-semibold">{time.toLocaleTimeString()}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }




"use client"

import { useState, useEffect } from "react"
import Img1 from "./assets/center-image.jpeg"
import Img2 from "./assets/floral.webp"

export default function App() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 100)
    return () => clearInterval(timer)
  }, [])

  const seconds = time.getSeconds()
  const minutes = time.getMinutes()
  const hours = time.getHours()
  const milliseconds = time.getMilliseconds()

  const secondDeg = (seconds + milliseconds / 1000) * 6
  const minuteDeg = minutes * 6 + seconds * 0.1
  const hourDeg = (hours % 12) * 30 + minutes * 0.5

  return (
    <div className="flex justify-center items-center min-h-screen relative overflow-hidden">
      {/* Full Background Image */}
      <img
        src={Img2} // change this
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Sakura Gradient overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(255, 182, 193, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 192, 203, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 70%, rgba(255, 182, 193, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 90% 80%, rgba(255, 192, 203, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 10% 90%, rgba(255, 182, 193, 0.3) 0%, transparent 50%)
          `,
        }}
      />

      {/* Clock Container */}
      <div className="relative flex justify-center items-center z-20">
        <div className="w-80 h-80 rounded-full bg-gradient-to-br from-white to-pink-50 shadow-2xl border-4 border-pink-200 relative flex justify-center items-center">
          
          {/* Hour Numbers */}
          <div className="absolute inset-0 flex justify-center items-center">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="absolute text-2xl font-bold text-pink-400 select-none"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-120px) rotate(${-i * 30}deg)`,
                  transformOrigin: "center 120px",
                }}
              >
                {i === 0 ? 12 : i}
              </div>
            ))}
          </div>

          {/* Clock Hands */}
          <div className="absolute inset-0 flex justify-center items-center">
            <div
              className="absolute w-2 bg-gradient-to-t from-[#edb2b8] to-[#edb2b8] origin-bottom rounded-full shadow-lg transition-transform duration-1000 ease-out z-30"
              style={{
                height: "80px",
                transform: `rotate(${hourDeg}deg)`,
                transformOrigin: "center bottom",
                bottom: "50%",
              }}
            />
            <div
              className="absolute w-1.5 bg-gradient-to-t from-[#edb2b8] to-[#edb2b8] origin-bottom rounded-full shadow-lg transition-transform duration-700 ease-out z-20"
              style={{
                height: "110px",
                transform: `rotate(${minuteDeg}deg)`,
                transformOrigin: "center bottom",
                bottom: "50%",
              }}
            />
            {/* <div
              className="absolute w-0.5 bg-gradient-to-t from-rose-600 to-rose-400 origin-bottom rounded-full shadow-lg z-40"
              style={{
                height: "130px",
                transform: `rotate(${secondDeg}deg)`,
                transformOrigin: "center bottom",
                bottom: "50%",
                transition: seconds === 0 ? "none" : "transform 0.1s ease-out",
              }}
            /> */}

            {/* Center Image (over clock hands) */}
            <img
              src={Img1} // change this
              alt="Center Logo"
              className="absolute w-78 h-78 rounded-full object-cover opacity-70 border-2 border-white shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
