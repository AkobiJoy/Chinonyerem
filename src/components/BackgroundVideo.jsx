
// "use client";


// export default function BackgroundVideo({ title, subtitle }) {
//   return (
//     <div className="video-container">
//       <video autoPlay loop muted playsInline className="bgVideo">
//         <source src="/videos/running.mp4"  type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       <div className="overlayContent">
//         <h1 className="text-white text-5xl font-bold">{title}</h1>
//         {subtitle && <p className="text-white mt-4">{subtitle}</p>}
//       </div>

//       <style jsx>{`
//         .video-container {
//           position: relative;
//           width: 100%;
//           height: 90vh;
//           overflow: hidden;
//         }
//         .bgVideo {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transform: translate(-50%, -50%);
//           z-index: -1;
//         }
//         .overlayContent {
//           position: relative;
//           z-index: 10;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           height: 100%;
//           text-align: center;
//           padding: 0 1rem;
//         }
//       `}</style>
//     </div>
//   );
// }



"use client";

export default function BackgroundVideo({ title, children}) {
  return (
    <div className="video-container">
      <video autoPlay loop muted playsInline className="bgVideo">
        <source src="/videos/running.mp4" type="video/mp4" />
      </video>

      {/* LEFT overlay content */}
      <div className="video-left-overlay text-4xl">{children}</div>

      {/* CENTER title */}
      <div className="overlayContent">
        <h1 className="text-white text-5xl font-bold">{title}</h1>
      </div>
    </div>
  );
}
