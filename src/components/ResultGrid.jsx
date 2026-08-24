
// import { useDispatch, useSelector } from 'react-redux'
// import { fetchPhotos, fetchVideos, fetchGifs } from '../api/mediaApi'
// import { setLoading, setError, setResults } from '../redux/feature/searchSlice'
// import { useEffect } from 'react'
// import ResultCard from './ResultCard'

// const ResultGrid = () => {

//     const dispatch = useDispatch()
//     const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

//     useEffect(function () {
//         if (!query) return
//         const getData = async () => {
//             try {
//                 dispatch(setLoading())
//                 let data = []
//                 if (activeTab == 'photos') {
//                     let response = await fetchPhotos(query)                    
//                     data = response.map((item) => ({
//                         id: item.id,
//                         type: 'photo',
//                         title: item.alt_description,
//                         thumbnail: item.urls.small,
//                         src: item.urls.full,
//                         url:item.links.html
//                     }))
//                 }
//                 if (activeTab == 'videos') {
//                     let response = await fetchVideos(query)


//                     data = response.data.videos.map((item) => ({
//                         id: item.id,
//                         type: 'video',
//                         title: item.user.name || 'video',
//                         thumbnail: item.image,
//                         src: item.video_files[0].link,
//                         url:item.url
//                     }))
//                 }
//                 if (activeTab == 'gif') {
//                     let response = await fetchGifs(query)

//                     data = response.map((item) => ({
//                     id: item.id,
//                     type: "gif",
//                     title: item.title || "GIF",
//                     thumbnail: item.images.fixed_width.url,
//                     src: item.images.original.url,
//                     url: item.url
//                 }));

//                 }
//                 dispatch(setResults(data))

//             } catch (err) {
//                 dispatch(setError(err.message))
//             }
//         }
//         getData()
//     }, [query, activeTab,dispatch])

//     if (error) return <h1>Error</h1>
//     if (loading) return <h1>Loading...</h1>

//     return (
//         <div className='flex justify-between w-full flex-wrap gap-6 overflow-auto px-10'>
//             {results.map((item, idx) => {
//                 return <div key={idx}>
//                     <ResultCard item={item} />
//                 </div>
//             })}
//         </div>
//     )
// }

// export default ResultGrid





import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchVideos, fetchGifs } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/feature/searchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'
// import React from 'react'

function ResultGrid() {
    const dispatch = useDispatch()
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

    useEffect(function () {
        if (!query) return
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data
                if (activeTab == 'photos') {
                    // data = await fetchPhotos(query)
                    let response = await fetchPhotos(query)
                    console.log(response)
                    data = response.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url: item.links.html
                    }))
                }

                if (activeTab == 'videos') {
                    let response = await fetchVideos(query)
                    // console.log(response.data.videos)
                    data = response.map((item) => ({
                        id: item.id,
                        type: "video",
                        title: item.user?.name || "Video",
                        thumbnail: item.image,
                        src: item.video_files.find(
                            (file) => file.quality === "hd"
                        )?.link || item.video_files[0]?.link,
                        url: item.url
                    }));

                }

                if (activeTab == 'gif') {
                    let response = await fetchGifs(query)
                    // console.log(response)
                    data = response.map((item) => ({
                        id: item.id,
                        type: "gif",
                        title: item.title || "GIF",
                        thumbnail: item.images.fixed_width.url,
                        src: item.images.original.url,
                        url: item.url
                    }));
                }
                console.log(data);
                dispatch(setResults(data))
            }
            catch (err) {
                dispatch(setError(err.message))
            }





        }
        getData()

    }, [query, activeTab, dispatch])

    if (error) return <h1>Error</h1>
    if (loading) return <h1>Loading...</h1>




    return (
        //    <div className='flex justify-between w-full flex-wrap gap-2 overflow-auto px-10'>
        //      {results.map((item, idx) => {
        //         return <div key={idx}>
        //             {/* <a target='_blank' href={item.url}>
        //                 <ResultCard item={item} />
        //             </a> */}
        //              <ResultCard item={item} />

        //         </div>
        //     })}
        // </div>

        <div
            className="
    grid
    grid-cols-2
    sm:grid-cols-2
    md:grid-cols-3
    lg:grid-cols-4
    xl:grid-cols-5
    gap-4
    sm:gap-5
    w-full
    px-3
    sm:px-5
    lg:px-8
  "
        >
            {results.map((item) => (
                <ResultCard
                    key={`${item.type}-${item.id}`}
                    item={item}
                />
            ))}
        </div>
    )
}

export default ResultGrid