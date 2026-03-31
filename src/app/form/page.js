"use client";

import { useState } from "react";

export default function FormPage() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="p-5 text-center">
      <h1 className="text-2xl font-bold mb-4">Form Page</h1>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-2">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-400 px-2 py-1 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
        >
          Submit
        </button>
      </form>

      {/* Conditional rendering */}
      {submitted && (
        <p className="mt-4 text-lg">Hello, {name}! Nice to meet you.</p>
      )}
    </div>
  );
}