import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "../Redux/counterSlice";

const Counter = () => {
    const [amount, setAmount] = useState(0)
    const { count } = useSelector(state => state.counterReducer);
    const dispatch = useDispatch()

    const handleIncrementAmount = () => {
        if (amount) {
            dispatch(incrementByAmount(amount))
        } else {
            alert("please enter the amount")
        }
    }


    return (
        <div className="d-flex flex-column align-items-center bg-dark text-light justify-content-center vh-100">
            <div className="border rounded p-5 text-center" style={{ width: "400px" }}>
                <h1 className="mb-4 text-light">Counter App</h1>

                <div className="display-1 fw-bold mb-4">{count}</div>

                <div className="d-flex justify-content-center gap-3 mb-4">

                    <button onClick={() => dispatch(decrement())} className="btn btn-warning">Decrement</button>
                    <button onClick={() => dispatch(reset())} className="btn btn-danger">Reset</button>
                    <button onClick={() => dispatch(increment())} className="btn btn-success">Increment</button>


                </div>

                <div className="input-group">
                    <input onChange={e => setAmount(e.target.value)}
                        type="number"
                        className="form-control w-50 me-4"
                        placeholder="Enter amount..."
                    />
                    <button onClick={handleIncrementAmount} className="btn btn-primary mt-3">
                        Increment by Amount
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Counter;
