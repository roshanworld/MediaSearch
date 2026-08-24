// import React from 'react'

import { useDispatch , useSelector } from 'react-redux'
import {setActiveTabs} from '../redux/feature/searchSlice'
function Tabs() {
  const tabs = ['photos' , 'videos' , 'gif']
  const dispatch = useDispatch()
  const activeTab = useSelector((state)=> state.search.activeTab)
  return (
    <>
        <div className="flex gap-5 p-10">
          {
            tabs.map(function(elem, idx){
              return(
                <button className={`${(activeTab==elem?'bg-green-700': 'bg-blue-400')} transition cursor-pointer active:scale-95 px-5 py-2 rounded uppercase `}
              key={idx}
              onClick={() => {
                dispatch(setActiveTabs(elem))
              }
              }>
                   {elem}
                </button>
              )
            })
          }

        </div>
    </>
  )
}

export default Tabs