import { createSlice } from "@reduxjs/toolkit";
import { resetApplication } from "../action/actions";

const initialState = {
    destinations: [
        {
            name: "Paris",
            days: 5,
            fact: "Known as the City of Light.",
        },
        {
            name: "Tokyo",
            days: 7,
            fact: "Famous for its cherry blossoms.",
        },
        {
            name: "New York",
            days: 4,
            fact: "Home to the Statue of Liberty.",
        },
    ],
    destinationSelected: null,
};

const destinationSlice = createSlice({
    name: "destination",
    initialState: initialState,
    reducers: {
        destinationClicked: (state, actions) => {
            state.destinationSelected = actions.payload;
            //console.log(actions);
        },
        // resetDestination: (state) => {
        //     state.destinationSelected = null;
        // },
    },
    extraReducers: (builder) => {
        builder.addCase(resetApplication, (state, action) => {
            state.destinationSelected = null;
        });
    },
});

export const destinationReducer = destinationSlice.reducer;
export const { destinationClicked } = destinationSlice.actions;
