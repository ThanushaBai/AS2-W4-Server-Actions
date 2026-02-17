"use client";

import { useState } from "react";
import { registerUser } from "./actions";

export default function Home() {
  const [message, setMessage] = useState("");

  async function handleAction(formData: FormData) {
    const result = await registerUser(formData);
    if (result?.error) setMessage(result.error);
    if (result?.success) setMessage(result.success);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        action={handleAction}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-black">
          Server Action Registration
        </h2>

        <input name="fullName" placeholder="Full Name" className="w-full border p-2 rounded text-black" />
        <input name="email" type="email" placeholder="Email" className="w-full border p-2 rounded text-black" />
        <input name="password" type="password" placeholder="Password" className="w-full border p-2 rounded text-black" />

        {message && (
          <p className="text-center text-red-500">{message}</p>
        )}

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
}
