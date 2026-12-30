import { createSlice } from "@reduxjs/toolkit"

const initialState={
    notes:localStorage.getItem("notes")?JSON.parse.getItem("notes"):[]
}

export default NotesSlice