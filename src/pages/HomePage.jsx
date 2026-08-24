






import { useSelector } from 'react-redux'
import ResultGrid from '../components/ResultGrid'
import SearchBar from '../components/SearchBar'
import Tabs from '../components/Tabs'

import React from 'react'

function HomePage() {
       const { query } = useSelector((Store) => Store.search)
  return (
    <div>
        <div className='py-6 px-10 bg-(--c1)'>
            {/* <h2 className='font-medium text-2xl'>MediaSearch</h2> */}
            <div className=''> 

            </div>
        </div>
        <SearchBar />
          {query != '' ? <div><Tabs /><ResultGrid /></div> : ''}
    </div>
  )
}

export default HomePage