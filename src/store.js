
import { configureStore } from "@reduxjs/toolkit";
import NotesReducer from './Redux/NotesSlice';

export const store = configureStore({
    reducer: {
        notes:NotesReducer,
    },
});
