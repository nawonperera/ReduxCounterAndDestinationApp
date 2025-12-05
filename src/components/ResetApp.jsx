import React from "react";
import { useDispatch } from "react-redux";
//import { resetDestination } from "../redux/slice/destinationSlice";
//import { resetCounter } from "../redux/slice/counterSlice";
import { resetApplication } from "../redux/action/actions";

const ResetApp = () => {
    const dispatch = useDispatch();
    return (
        <div className="text-center pt-4">
            <button
                className="btn btn-warning"
                onClick={() => {
                    //dispatch(resetDestination());
                    //dispatch(resetCounter());
                    dispatch(resetApplication());
                }}
            >
                Reset App
            </button>
        </div>
    );
};

export default ResetApp;
