import { createSlice } from "@reduxjs/toolkit"

const initialState={
    notes:localStorage.getItem("notes")?JSON.parse.getItem("notes"):[]
}

export const NotesSlice=createSlice({
    name:"note",
    initialState,
    reducers:{
        addToNote:(state,action)=>{
            const Note=action.payload;
            state.notes.push(Note);
            localStorage.setItem("Note",state.notes);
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
