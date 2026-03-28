"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("ranithudulneth@gmail.com");
  const [password, setPassword] = useState("Dulneth@123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/admin");
    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 min-h-[80vh] flex flex-col items-center justify-center">
      <div className="w-full max-w-md animate-fade-in">
        <Link href="/" className="inline-flex items-center text-[10px] uppercase tracking-widest text-[#111111]/60 hover:text-[#111111] transition-colors mb-12">
          <ChevronLeft className="w-3 h-3 mr-1 stroke-1" />
          Back to Store
        </Link>

        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl mb-2">Admin Access</h1>
          <p className="text-xs uppercase tracking-widest text-[#111111]/60">Secure Portal</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          {error && (
            <div className="bg-red-50 text-red-500 text-xs uppercase tracking-widest p-4 text-center border border-red-100">
              {error}
            </div>
          )}

          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 mt-4 disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
