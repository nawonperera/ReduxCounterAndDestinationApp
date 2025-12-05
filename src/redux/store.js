import { configureStore } from "@reduxjs/toolkit";
import { counterReducer } from "./slice/counterSlice.js";
import { destinationReducer } from "./slice/destinationSlice.js";

export const store = configureStore({
    reducer: {
        counterStore: counterReducer,
        destinationStore: destinationReducer,
    },
});

console.log(store.getState());
