import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="text-2xl font-bold mb-4">What's your name?</h1>

      <input
        type="text"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        placeholder="Enter your name"
        className="px-4 py-2 border border-gray-300 rounded mb-4"
      />

      <p className="text-lg text-gray-700">
        Hello, <span className="font-semibold text-blue-600">{name || "stranger"}</span>!
      </p>
    </div>
  );
}

export default App;
