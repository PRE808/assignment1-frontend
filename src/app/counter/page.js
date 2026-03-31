"use client"; // Required for using state

import { useState } from "react";

export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-5 text-center">
      <h1 className="text-2xl font-bold mb-4">Counter Page</h1>
      <p className="text-xl mb-4">Count: {count}</p>
      <div className="flex justify-center gap-4">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={() => setCount(count + 1)}
        >
          Increase
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => setCount(count - 1)}
        >
          Decrease
        </button>
      </div>
    </div>
  );
}