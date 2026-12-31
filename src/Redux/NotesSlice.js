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
            state.notes.push(Note);
            localStorage.setItem("Note",JSON.stringify(state.notes));
            toast("Note created successfully");
        },

        removeNote:(state,action)=>{

        },

        updateNote:(state,action)=>{

        },

        ResetNote:(state,action)=>{

        }

    }
})

export const {addToNote,removeNote,updateNote,ResetNote}=NotesSlice.actions
export default NotesSlice.reducer
