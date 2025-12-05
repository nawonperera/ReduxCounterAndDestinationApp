import { createSlice } from "@reduxjs/toolkit";
//import { resetDestination } from "./destinationSlice.js";
import { resetApplication } from "../action/actions.js";

const initialState = { count: 10 };

const counterSlice = createSlice({
    name: "counter",
    initialState: initialState,
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        incrementMultiplier: (state, actions) => {
            state.count += actions.payload;
        },
        decrementMultiplier: (state, actions) => {
            state.count -= actions.payload;
        },
        // resetCounter: (state) => {
        //     state.count = 0;
        // },
    },
    extraReducers: (builder) => {
        //builder.addCase("destination/resetDestination", (state, action) => {
        //builder.addCase(resetDestination.toString(), (state, action) => {
        builder.addCase(resetApplication, (state, action) => {
            state.count = 10;
        });
    },
});

export const {
    increment,
    decrement,
    incrementMultiplier,
    decrementMultiplier,
    //resetCounter,
} = counterSlice.actions;

export const counterReducer = counterSlice.reducer;
