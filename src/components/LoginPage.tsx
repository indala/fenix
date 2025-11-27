"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginAction } from "@/app/actions/auth";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleLogin(formData: FormData) {
    setLoading(true);
    setErrorMsg("");

    const values = Object.fromEntries(formData.entries());
    const email = values.email as string;
    const password = values.password as string;

    const res = await loginAction(email, password);

    if (res?.error) {
      setErrorMsg(res.error);
      setLoading(false);
      return;
    }

router.push("/dashboard");
   
  }

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/login_background.png')" }}
      />

      {/* Login Form */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md p-4"
      >
        <Card className="bg-transparent border-none shadow-[4px_4px_20px_rgba(0,0,0,0.35)]
 mt-40 ">
          <CardContent className="p-6 space-y-6">
            <h1 className="text-3xl font-bold text-center text-white">
              Welcome Back
            </h1>
            <p className="text-center text-sm text-gray-300">
              Sign in to continue
            </p>

            <form action={handleLogin} className="space-y-4 mt-6">
              <Input
                name="email"
                placeholder="Email"
                className="bg-white/20 text-white placeholder-gray-300 border-white/20"
              />
              <Input
                type="password"
                name="password"
                placeholder="Password"
                className="bg-white/20 text-white placeholder-gray-300 border-white/20"
              />

              {errorMsg && (
                <p className="text-red-400 text-sm text-center">{errorMsg}</p>
              )}

              <Button
  disabled={loading}
  className="
    relative w-full mt-6 rounded-xl py-5 font-semibold text-white 
    overflow-hidden
    bg-linear-to-r from-blue-500 to-indigo-600
    transition-all duration-300
    shadow-[0_6px_0_#243f99]
    active:translate-y-1 active:shadow-[0_3px_0_#243f99]
    group
  "
>
  {/* Left → Right Hover Shine */}
  <span
    className="
      absolute inset-0 
      bg-linear-to-r from-transparent via-white/20 to-transparent
      -translate-x-full
      group-hover:translate-x-full
      transition-transform duration-700
    "
  />

  {loading ? "Signing in..." : "Login"}
</Button>

            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}