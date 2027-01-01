import React from 'react'
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const ViewNote = () => {
  const {id}=useParams();
  const notes=useSelector((state)=>state.notes.notes);
  const note=notes.find((item)=>item.id===id);
  if(!note){
    toast.error("Note not found!!");
  }

  return (
    <div>
       <div className='flex mt-8 justify-between mx-auto'>
        <input type="text" value={note.title} disabled className='rounded-xl cursor-not-allowed p-4 w-[60%] bg-black text-white'/>
        <button onClick={()=>{
          navigator.clipboard.writeText(note.content)
          toast.success("Content copied to clipboard")
        }}>
          Copy</button>
        </div>
        <textarea value={note.content} disabled className='bg-black cursor-no-drop text-white p-4 mx-auto mt-8 min-h-[500px] min-w-[600px] rounded-xl'/>
    </div>
  )
}

export default ViewNote