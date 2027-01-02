import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeNote } from '../Redux/NotesSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';

const Notes = () => {

  const notes=useSelector((state)=>state.notes.notes);
  const [search,setSearch]=useState("");
  const dispatch=useDispatch();
  const filterData=notes.filter(
    (notes)=> notes.title.toLowerCase().includes(search.toLowerCase())
  );

  function handleDelete(noteId){
    dispatch(removeNote(noteId));
  }
  return (
    <div>
      <input type='search' placeholder='Enter title of note you want to search' value={search} onChange={(e)=>setSearch(e.target.value)} className='min-w-[1200px] rounded-xl mt-5 bg-white text-black mx-auto p-2'/>
      <div className='flex flex-row gap-5 text-black bg-white mt-5'>
        {
          filterData.length>0 && filterData.map(
            (note)=>{
              return(
                <div key={note.id} className='flex flex-col'>
                  <div>
                    <div>
                      {note.title}
                    </div>
                    {note.content}
                    <div className='flex flex-col'>
                      <div className='flex flex-row gap-5'>
                        <button onClick={()=>handleDelete(note.id)}>Delete</button>
                        <button onClick={()=> {navigator.clipboard.writeText(note.content) 
                        toast.success("Note copied successfully to clipboard")}}>Copy</button>
                        <button>
                          <NavLink to={`/Notes/${note.id}`}>View</NavLink></button>
                        <button><NavLink to={`/?noteId=${note.id}`}>Edit</NavLink></button>
                        <button onClick={async()=>{
                          try{
                          await navigator.share({title:note.title,text:note.content})
                          toast.success("Share")
                          }
                          catch(error){
                             if (error.name !== "AbortError") {
                              toast.error("Sharing failed!");
                             }
                          }
                        }}>Share</button>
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