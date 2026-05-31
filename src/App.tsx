import { useState } from "react";
import "./App.css";
import AuthCodeInput from "./AuthCodeInput";

const CORRECT_OTP = "123456";
const VERIFY_DELAY_MS = 2000;

function verifyOtp(code: string): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(code === CORRECT_OTP), VERIFY_DELAY_MS);
  });
}

function App() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(code: string) {
    setIsSubmitting(true);
    try {
      const isValid = await verifyOtp(code);
      alert(isValid ? "OTP verified successfully!" : "Invalid OTP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCodeInput
      length={6}
      onSubmit={onSubmit}
      isDisabled={isSubmitting}
      helpText={
        <>
          Submitting doesn't hit a real API. It triggers a fake promise that
          waits <strong>2 seconds</strong>, then resolves <code>true</code> if
          the code is <code>123456</code> and <code>false</code> otherwise.
        </>
      }
    />
  );
}

export default App;
