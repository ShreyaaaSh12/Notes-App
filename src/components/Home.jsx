import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {useSearchParams} from 'react-router-dom';
import { addToNote, updateNote } from '../Redux/NotesSlice';
import Notes from './Notes';
import { useEffect } from 'react';

const Home = () => {

    const [title,setTitle]=useState("");
    const [value,setValue]=useState("");
    const [searchParams,setParams]=useSearchParams();
    const noteId=searchParams.get("noteId");
    const notes=useSelector((state)=> state.notes.notes);
    const dispatch=useDispatch();

    function createNote(){
      const Note={
        title:title,
        content:value,
        id:noteId||Date().toString(36),
        createdAt:new Date().toISOString()
      }

      if(noteId){
        dispatch(updateNote(Note));
      }
      else{
        dispatch(addToNote(Note));
      }

      setTitle("");
      setValue("");
      setParams({});
    }

    useEffect(() => {
      if(noteId){
        const Note=notes.find((item)=>item.id===noteId);
        if(Note){
          setTitle(Note.title);
          setValue(Note.content);
        }
      }
    }, [noteId,notes]);
    
  return (
    <div>
      <div className='flex mt-8 justify-between mx-auto'>
        <input type="text" placeholder='Enter title here' value={title} onChange={(e)=>setTitle(e.target.value)} className='rounded-xl px-4 text-black w-[80%] bg-white '/>
        <button className='rounded-xl p-4 bg-blue-400 font-bold' onClick={createNote}>
          {
            noteId?"Update Note":"Create my note"
          }
        </button>
        </div>
        <textarea value={value} placeholder='Enter content here' onChange={(e)=>setValue(e.target.value)} className='bg-white text-black p-4 mx-auto mt-8 min-h-[600px] min-w-[1200px] rounded-xl'/>
    
    </div>
  )
}

export default Home