import { createSlice } from "@reduxjs/toolkit"
import toast from 'react-hot-toast';

const initialState={
    notes:localStorage.getItem("notes")?JSON.parse(localStorage.getItem("notes")):[]
}

export const NotesSlice=createSlice({
    name:"note",
    initialState,
    reducers:{
        addToNote:(state,action)=>{
            const Note=action.payload;
            const idx=state.notes.findIndex((item)=>item.title.toLowerCase()===Note.title.trim().toLowerCase());
            if(idx>=0){
                toast.error("Note title already exists!!");
                return;
            }
            state.notes.push(Note);
            localStorage.setItem("notes",JSON.stringify(state.notes));
            toast.success("Note created successfully");
        },

        removeNote:(state,action)=>{
            const Note=action.payload;
            const idx=state.notes.findIndex((item)=>item.title.toLowerCase()===Note.title.trim().toLowerCase());
            if(idx<0){
                toast.error("Can't delete as toast doesn't exist!!");
                return;
            }
            state.notes.splice(idx,1);
            localStorage.setItem("notes",JSON.stringify(state.notes));
            toast.success("Deleted successfully");
        },

        updateNote:(state,action)=>{
            const Note=action.payload;
            const idx=state.notes.findIndex((item)=>item.title.toLowerCase()===Note.title.trim().toLowerCase());
            if(idx<0){
                toast.error("Can't update paste doesn't exist");
                return;
            }
            state.notes[idx]=Note;
            localStorage.setItem("notes",JSON.stringify(state.notes));
            toast.success("Paste updated successfully");
        },

        ResetNote:(state,action)=>{
            state.notes=[];
            localStorage.removeItem("notes");
        }

    }
})

export const {addToNote,removeNote,updateNote,ResetNote}=NotesSlice.actions
export default NotesSlice.reducer
