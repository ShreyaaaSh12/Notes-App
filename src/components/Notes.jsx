import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Notes = () => {

  const notes=useSelector((state)=>state.notes.notes);
  const [search,setSearch]=useState("");
  const dispatch=useDispatch();
  const filterData=notes.filter(
    (notes)=> notes.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <input type='search' placeholder='Enter title of note you want to search' value={search} onChange={(e)=>setSearch(e.target.value)} className='min-w-[500px] rounded-xl mt-5 bg-black mx-auto p-2'/>
      <div className='flex flex-col gap-5 mt-5'>
        {
          filterData.length>0 && filterData.map(
            (note)=>{
              return(
                <div key={note.id} className='border'>
                  <div>
                    <div>
                      {note.title}

                    </div>
                    <div>
                      <div>
                        <button></button>
                      </div>
                      <Date></Date>
                    </div>
                  </div>
                </div>
              )
            }
          )
        }
      </div>
    </div>
  )
}

export default Notes