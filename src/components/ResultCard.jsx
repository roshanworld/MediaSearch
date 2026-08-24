




// // import React from 'react'
// // import { useDispatch } from 'react-redux'
// // import { addCollection, addedToast } from '../redux/feature/collectionSlice'



// // function ResultCard({item}) {

// //     const dispatch = useDispatch()
// //      const addToCollection = (item) => {
// //          dispatch(addCollection(item))
// //          dispatch(addedToast())
// //      }
      


// //      const downloadMedia = async (item) => {
// //   try {
// //     const response = await fetch(item.src);
// //     const blob = await response.blob();

// //     const url = window.URL.createObjectURL(blob);

// //     const link = document.createElement("a");
// //     link.href = url;
// //     link.download = `${item.title || item.type}.${item.type === "video" ? "mp4" : item.type === "gif" ? "gif" : "jpg"}`;

// //     document.body.appendChild(link);
// //     link.click();

// //     document.body.removeChild(link);
// //     window.URL.revokeObjectURL(url);
// //   } catch (error) {
// //     console.error("Download failed:", error);
// //   }
// // };

// //   return (
  


// //         <div className='w-[18vw] relative h-80 bg-white rounded-xl overflow-hidden'>
// //             <a target='_blank' className='h-full' href={item.url}>
// //                 {item.type == 'photo' ? <img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
// //                 {item.type == 'video' ? <video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video> : ''}
// //                 {item.type == 'gif' ? <img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
// //             </a>


// //     {/* <div id='bottom' className='flex justify-between gap-3 items-center w-full px-4 py-6 absolute bottom-0 text-white'>
// //           <h2 className='text-xl font-semibold capitalize h-14 overflow-hidden' >{item.title}</h2>
// //           <button 
// //           onClick={()=>{
// //             addToCollection(item)
// //           }}
// //           className='bg-indigo-600 active:scale-95 text-white rounded px-3 py-1 cursor-pointer font-medium'>

// //                   Save
// //           </button>
// //     </div>
// //      */}


// //      <div className="flex justify-between gap-3 items-center w-full px-4 py-6 absolute bottom-0 text-white">

// //   <h2 className="text-xl font-semibold capitalize h-14 overflow-hidden">
// //     {item.title}
// //   </h2>

// //   <div className="flex gap-2">

// //     <button
// //       onClick={() => addToCollection(item)}
// //       className="bg-indigo-600 active:scale-95 text-white rounded px-3 py-1 cursor-pointer font-medium"
// //     >
// //       Save
// //     </button>

// //     <button
// //       onClick={() => downloadMedia(item)}
// //       className="bg-green-600 active:scale-95 text-white rounded px-3 py-1 cursor-pointer font-medium"
// //     >
// //       Download
// //     </button>

// //   </div>

// // </div>
// //     </div>
    
// //   )
// // }

// // export default ResultCard







// //new

// /* eslint-disable react/prop-types */

// import { useDispatch } from "react-redux";
// import {
//   addCollection,
//   addedToast,
// } from "../redux/feature/collectionSlice";

// import {
//   Bookmark,
//   Download,
// } from "lucide-react";

// function ResultCard({ item }) {
//   const dispatch = useDispatch();

//   const addToCollection = (item) => {
//     dispatch(addCollection(item));
//     dispatch(addedToast());
//   };

//   const downloadMedia = async (item) => {
//     try {
//       const response = await fetch(item.src);
//       const blob = await response.blob();

//       const url = window.URL.createObjectURL(blob);

//       const link = document.createElement("a");
//       link.href = url;

//       link.download = `${
//         item.title || item.type
//       }.${
//         item.type === "video"
//           ? "mp4"
//           : item.type === "gif"
//           ? "gif"
//           : "jpg"
//       }`;

//       document.body.appendChild(link);
//       link.click();

//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error("Download failed:", error);
//     }
//   };

//   return (
//     <div className="group relative w-full h-[320px] sm:h-[340px] md:h-[360px] overflow-hidden rounded-2xl bg-gray-900 shadow-md hover:shadow-xl transition-all duration-300">

//       {/* Media */}
//       <a
//         href={item.url}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="block w-full h-full"
//       >
//         {item.type === "photo" && (
//           <img
//             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//             src={item.src}
//             alt={item.title || "Photo"}
//           />
//         )}

//         {item.type === "video" && (
//           <video
//             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//             autoPlay
//             loop
//             muted
//             playsInline
//             src={item.src}
//           />
//         )}

//         {item.type === "gif" && (
//           <img
//             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//             src={item.src}
//             alt={item.title || "GIF"}
//           />
//         )}
//       </a>

//       {/* Dark gradient */}
//       <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

//       {/* Bottom content */}
//       <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4">

//         <div className="flex items-end gap-3">

//           {/* Title */}
//           <div className="min-w-0 flex-1">
//             <h2
//               className="
//                 text-sm sm:text-base md:text-lg
//                 font-semibold
//                 text-white
//                 leading-snug
//                 line-clamp-2
//                 drop-shadow-lg
//               "
//               title={item.title}
//             >
//               {item.title || "Untitled"}
//             </h2>

//             <span className="mt-1 inline-block text-[10px] sm:text-xs uppercase tracking-wider text-white/60">
//               {item.type}
//             </span>
//           </div>

//           {/* Buttons */}
//           <div className="flex shrink-0 gap-2">

//             {/* Save */}
//             <button
//               onClick={() => addToCollection(item)}
//               title="Save to collection"
//               aria-label="Save to collection"
//               className="
//                 flex items-center justify-center
//                 w-9 h-9 sm:w-10 sm:h-10
//                 rounded-full
//                 bg-white/15
//                 backdrop-blur-md
//                 border border-white/20
//                 text-white
//                 hover:bg-indigo-600
//                 active:scale-90
//                 transition
//               "
//             >
//               <Bookmark size={17} strokeWidth={2} />
//             </button>

//             {/* Download */}
//             <button
//               onClick={() => downloadMedia(item)}
//               title="Download"
//               aria-label="Download"
//               className="
//                 flex items-center justify-center
//                 w-9 h-9 sm:w-10 sm:h-10
//                 rounded-full
//                 bg-white/15
//                 backdrop-blur-md
//                 border border-white/20
//                 text-white
//                 hover:bg-green-600
//                 active:scale-90
//                 transition
//               "
//             >
//               <Download size={17} strokeWidth={2} />
//             </button>

//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default ResultCard;





//new



/* eslint-disable react/prop-types */

import { useDispatch } from "react-redux";
import {
  addCollection,
  addedToast,
} from "../redux/feature/collectionSlice";
import { Bookmark, Download } from "lucide-react";

function ResultCard({ item }) {
  const dispatch = useDispatch();

  const addToCollection = (item) => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };

  const downloadMedia = async (item) => {
    try {
      const response = await fetch(item.src);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${item.title || item.type}.${
        item.type === "video"
          ? "mp4"
          : item.type === "gif"
          ? "gif"
          : "jpg"
      }`;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="group relative h-[220px] sm:h-[240px] md:h-[280px] lg:h-[300px] xl:h-[320px] overflow-hidden rounded-2xl bg-gray-900 shadow-md">

      {/* Media */}
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
      >
        {item.type === "photo" && (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt={item.title || "Photo"}
          />
        )}

        {item.type === "video" && (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src={item.src}
          />
        )}

        {item.type === "gif" && (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt={item.title || "GIF"}
          />
        )}
      </a>

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to from-black/90 to-transparent pointer-events-none" />

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 w-full p-3">
        <div className="flex items-end gap-3">

          {/* Title */}
          <div className="flex-1 min-w-0">
            <h2
              className="text-sm font-semibold text-white line-clamp-2"
              title={item.title}
            >
              {item.title || "Untitled"}
            </h2>

            <span className="text-xs uppercase text-white/60">
              {item.type}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">

            <button
              onClick={() => addToCollection(item)}
              title="Save to collection"
              aria-label="Save to collection"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-indigo-600 active:scale-90"
            >
              <Bookmark size={17} />
            </button>

            <button
              onClick={() => downloadMedia(item)}
              title="Download"
              aria-label="Download"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-green-600 active:scale-90"
            >
              <Download size={17} />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultCard;