"use client";

import { Activity, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    // Handle Input Changes
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle Submit
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const toastId = toast.loading("Creating your account...");

        try {
            const { data, error } = await authClient.signUp.email({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            if (error) {
                toast.error(error.message || "Something went wrong. Please try again.", {
                    id: toastId,
                });
                return;
            }

            // সফল হলে সাকসেস টোস্ট দেখান
            toast.success("Account created successfully! Redirecting...", {
                id: toastId,
            });

            // ফর্ম ক্লিয়ার করুন
            setFormData({ name: "", email: "", password: "" });

            // ১.৫ সেকেন্ড পর রিডাইরেক্ট করুন (যাতে ইউজার টোস্টটি দেখতে পায়)
            setTimeout(() => {
                router.push("/auth/login");
                router.refresh();
            }, 1500);

        } catch (err) {
            toast.error("Failed to create account. Please check your connection.", {
                id: toastId,
            });
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* ================= LEFT SIDE (Form) ================= */}
            <div className="flex w-full flex-col justify-center px-8 sm:px-16 md:w-1/2 lg:px-24 xl:px-32">
                {/* Logo */}
                <div className="mb-12 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                        <Activity className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Doc Tracker</span>
                </div>

                {/* Form Area */}
                <div className="w-full max-w-md">
                    <h1 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
                        Create an account
                    </h1>
                    <p className="mb-8 text-sm text-gray-500">
                        Please enter your details to sign up.
                    </p>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Name Field */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="h-11 pl-10 text-sm"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="h-11 pl-10 text-sm"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="h-11 pl-10 pr-10 text-sm"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Sign Up Button */}
                        <Button
                            type="submit"
                            className="mt-2 h-11 w-full text-sm font-semibold"
                        >
                            Sign Up
                        </Button>
                    </form>

                    {/* Login Link */}
                    <p className="mt-8 text-center text-sm text-gray-600">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="font-semibold text-primary hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>

            {/* ================= RIGHT SIDE (Image/Blue Panel) ================= */}
            <div className="relative hidden w-1/2 items-center justify-center overflow-hidden rounded-l-xl bg-blue-700 md:flex">
                {/* Background Decor */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800" />

                {/* Content Container */}
                <div className="relative z-10 flex w-full max-w-2xl flex-col p-12">
                    {/* Text */}
                    <div className="mb-12">
                        <h2 className="mb-4 text-4xl font-bold leading-tight text-white">
                            The Seamless, Intuitive & <br />
                            Cloud-Based Platform
                        </h2>
                        <p className="text-blue-100">
                            Our platform is used by 300+ hospitals worldwide.
                        </p>
                    </div>

                    {/* Mockup Image */}
                    <div className="relative mt-8 w-full overflow-hidden rounded-xl border-4 border-gray-900 bg-white shadow-2xl shadow-black/50">
                        {/* Fake Dashboard Header */}
                        <div className="flex items-center border-b bg-gray-50 px-4 py-3">
                            <div className="flex gap-1.5">
                                <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                                <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                                <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                            </div>
                            <div className="ml-4 text-xs font-medium text-gray-400">app.doctortracker.com</div>
                        </div>
                        {/* Fake Dashboard Body */}
                        <div className="flex h-[400px]">
                            {/* Sidebar */}
                            <div className="w-1/4 border-r bg-gray-50 p-4">
                                <div className="mb-4 h-4 w-3/4 rounded bg-gray-200" />
                                <div className="mb-2 h-3 w-full rounded bg-gray-200" />
                                <div className="mb-2 h-3 w-5/6 rounded bg-gray-200" />
                                <div className="mb-2 h-3 w-full rounded bg-gray-200" />
                            </div>
                            {/* Main Content */}
                            <div className="flex-1 p-6">
                                <div className="mb-6 h-6 w-1/3 rounded bg-gray-200" />
                                <div className="mb-8 grid grid-cols-3 gap-4">
                                    <div className="h-20 rounded border bg-gray-50" />
                                    <div className="h-20 rounded border bg-gray-50" />
                                    <div className="h-20 rounded border bg-gray-50" />
                                </div>
                                <div className="h-40 rounded border bg-gray-50" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}