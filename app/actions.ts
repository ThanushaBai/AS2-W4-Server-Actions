"use server";

export async function registerUser(formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!fullName || !email || !password) {
    return { error: "All fields are required" };
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log("User:", { fullName, email });

  return { success: "User registered successfully!" };
}
