"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

const VerifyPage: React.FC = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setMessage("Token missing");
        setStatus("error");
        return;
      }

      setStatus("loading");
      try {
        const res = await axios.get(
          `http://localhost:4400/auth/verify?token=${token}`
        );
        setMessage(res.data.message || "Account verified successfully");
        setStatus("success");
      } catch (err: any) {
        setMessage(err.response?.data?.message || "Verification failed");
        setStatus("error");
      }
    };

    verify();
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      {status === "loading" && <p>Verifying your account...</p>}

      {status === "success" && (
        <>
          <h1 className="text-2xl font-bold mb-2">Registration Successful!</h1>
          <p className="mb-6 text-gray-700">{message}</p>
          <a
            href="/signin"
            className="mt-2 px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Go to Sign In
          </a>
        </>
      )}

      {status === "error" && <p className="text-red-600">{message}</p>}
    </div>
  );
};

export default VerifyPage;
