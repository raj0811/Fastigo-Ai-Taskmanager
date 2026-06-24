import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const signup = async () => {
        if (!name.trim()) {
            return toast.error("Name is required");
        }

        if (!email.trim()) {
            return toast.error("Email is required");
        }

        if (!password.trim()) {
            return toast.error("Password is required");
        }

        if (password.length < 6) {
            return toast.error(
                "Password must be at least 6 characters"
            );
        }

        try {
            setLoading(true);

            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/user/create`,
                {
                    name,
                    email,
                    password,
                }
            );

            toast.success(
                res?.data?.message ||
                "Account created successfully!"
            );

            setTimeout(() => {
                window.location.href = "/login";
            }, 1500);
        } catch (err: any) {
            toast.error(
                err?.response?.data?.message ||
                "Failed to create account"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white">

            {/* LEFT SECTION */}
            <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 items-center justify-center p-10">
                <div className="text-center">
                    <img
                        src="https://cdni.iconscout.com/illustration/premium/preview/sign-up-illustration-svg-download-png-5230178.png?f=webp&h=700"
                        alt="Signup"
                        className="w-[80%] mx-auto"
                    />

                    <h2 className="text-2xl font-bold text-blue-700 mt-6">
                        Start Managing Tasks
                    </h2>

                    <p className="text-gray-600 mt-2">
                        Create projects, manage tasks and stay productive.
                    </p>
                </div>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-blue-700">
                            Create Account
                        </h1>

                        <p className="text-gray-500 mt-1 text-sm">
                            Sign up to start using Task Manager
                        </p>
                    </div>

                    {/* NAME */}
                    <div className="mb-4">
                        <label className="text-sm text-gray-600">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full mt-1 p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                        />
                    </div>

                    {/* EMAIL */}
                    <div className="mb-4">
                        <label className="text-sm text-gray-600">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter email"
                            className="w-full mt-1 p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />
                    </div>

                    {/* PASSWORD */}
                    <div className="mb-6">
                        <label className="text-sm text-gray-600">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Create password"
                            className="w-full mt-1 p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />
                    </div>

                    {/* BUTTON */}
                    <button
                        onClick={signup}
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition-all shadow-md"
                    >
                        {loading
                            ? "Creating Account..."
                            : "Sign Up"}
                    </button>

                    {/* LOGIN LINK */}
                    <p className="text-center text-sm text-gray-600 mt-5">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            Login
                        </Link>
                    </p>

                    <p className="text-center text-xs text-gray-500 mt-6">
                        Organize tasks • Track progress • Stay productive
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;