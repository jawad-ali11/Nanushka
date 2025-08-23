import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/src/utils/firebase.browser";

interface ForgotPasswordModalProps {
  open: boolean;
  onClose: () => void;
}

const ForgotPasswordModal = ({ open, onClose }: ForgotPasswordModalProps) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent! Check your inbox.");
      onClose();
    } catch (err) {
      setMessage("Error: " + (err instanceof Error ? err.message : err));
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-[350px]">
        <h2 className="text-lg mb-4">Reset Password</h2>
        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 w-full mb-3"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
          onClick={handleReset}
          type="button"

        >
          Send reset link
        </button>
        {message && <p className="mt-2 text-sm">{message}</p>}
        <button
          className="mt-4 text-gray-500 underline"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;