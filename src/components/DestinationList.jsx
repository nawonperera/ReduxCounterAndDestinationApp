import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { destinationClicked } from "../redux/slice/destinationSlice";

const DestinationList = () => {
    const destinationList = useSelector(
        (state) => state.destinationStore.destinations
    );
    console.log(destinationList);

    const dispatch = useDispatch();

    return destinationList.map((destination, index) => {
        return (
            <div className="text-center row border-bottum" key={index}>
                <div className="col-8 pt-2">{destination.name}</div>
                <div className="col-4">
                    <button
                        className="btn btn-success form-control m-1"
                        onClick={() =>
                            dispatch(destinationClicked(destination))
                        }
                    >
                        Details
                    </button>
                </div>
            </div>
        );
    });
};

export default DestinationList;
