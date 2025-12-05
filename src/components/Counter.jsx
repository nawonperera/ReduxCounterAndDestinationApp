import { useSelector, useDispatch } from "react-redux";
import {
    decrement,
    increment,
    incrementMultiplier,
    decrementMultiplier,
} from "../redux/slice/counterSlice.js";
import { useState } from "react";

function Counter() {
    const count = useSelector((state) => state.counterStore.count);
    const dispatch = useDispatch();
    const [multiplier, setMultiplier] = useState(1);

    return (
        <div className="m-4 row border text-center">
            <h1 className="text-warning pt-3">Counter App</h1>
            <hr />
            <span className="col-4 offset-4 badge bg-scondary fs-1 p-3 mb-3">
                {count}
            </span>

            {/* Increment and Decrement counter */}

            <div className="pb-2 col-6">
                <div className="border p-2">
                    <p className="text-success h3">Basic Counter</p>
                    <button
                        className="btn btn-danger mx-2"
                        onClick={() => dispatch(decrement())}
                    >
                        Decrement
                    </button>
                    <button
                        className="btn btn-success mx-2"
                        onClick={() => dispatch(increment())}
                    >
                        Increment
                    </button>
                </div>
            </div>

            {/* Multiplier Counter */}

            <div className="pb-2 col-6">
                <div className="border p-2">
                    <p className="text-success h3">Multiplier Counter</p>
                    <input
                        type="text"
                        placeholder="multiplier..."
                        className="form-control my-2"
                        value={multiplier}
                        onChange={(e) => setMultiplier(Number(e.target.value))}
                        // Number(e.target.value) means to convert string to number
                    />
                    <button
                        className="btn btn-danger mx-2"
                        onClick={() =>
                            dispatch(decrementMultiplier(multiplier))
                        }
                    >
                        Decrement
                    </button>
                    <button
                        className="btn btn-success mx-2"
                        onClick={() =>
                            dispatch(incrementMultiplier(multiplier))
                        }
                    >
                        Increment
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Counter;
