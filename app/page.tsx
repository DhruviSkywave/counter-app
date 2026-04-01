"use client";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { increment, decrement, reset } from "../redux/counterSlice";

export default function Home() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Counter App Using Redux Toolkit</h2>

      <h1 style={{ fontSize: "60px" }}>{count}</h1>

      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        <button style={{
          padding: "10px 20px",
          backgroundColor: "#b2d8e5",
          border: "none",
          cursor: "pointer"
        }} onClick={() => dispatch(increment())}>Increment</button>
        <button style={{
          padding: "10px 20px",
          backgroundColor: "#b2d8e5",
          border: "none",
          cursor: "pointer"
        }} onClick={() => dispatch(decrement())} disabled={count === 0}>Decrement</button>
        <button style={{
          padding: "10px 20px",
          backgroundColor: "#b2d8e5",
          border: "none",
          cursor: "pointer"
        }} onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
}