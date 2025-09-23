import { Mail, Lock, KeyRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import api from "../utils/apiHandler";
import { setAuthData } from "../utils/authHelper";

// ✅ Validation Schemas
const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
  otp: Yup.string().when("step", {
    is: 2,
    then: Yup.string().length(6, "OTP must be 6 digits").required("OTP is required"),
  }),
});

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = login, 2 = otp
  const [email, setEmail] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  const handleSubmit = async (values) => {
    if (step === 1) {
      // Step 1: Request OTP
      try {
        setIsSendingOtp(true); // start loading
        const res = await api.post("/student/login", {
          email: values.email,
          password: values.password,
        });
        setIsSendingOtp(false); // stop loading

        if (res.data.message.includes("OTP")) {
          setEmail(values.email);
          setStep(2); // show OTP field
          alert(res.data.message);
        } else {
          alert(res.data.message);
        }
      } catch (error) {
        setIsSendingOtp(false);
        console.error("Login error:", error);
        alert("Something went wrong during login");
      }
    } else {
      // Step 2: Verify OTP
      try {
        const payload = { email, otp: values.otp };
        const res = await api.post("/student/verify-otp", payload);

        if (res.data.token) {
          setAuthData(res.data.token, res.data.data);
          alert("Login successful!");
          navigate("/dashboard");
        } else {
          alert(res.data.message);
        }
      } catch (error) {
        console.error("OTP verification error:", error);
        alert("Something went wrong verifying OTP");
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 border border-gray-200">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Login with OTP
        </h2>

        <Formik
          initialValues={{ email: "", password: "", otp: "" }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <Field
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    disabled={step === 2} // disable after OTP sent
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 
                      border ${errors.email && touched.email ? "border-red-400" : "border-gray-300"} 
                      focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <Field
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    disabled={step === 2} // disable after OTP sent
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 
                      border ${errors.password && touched.password ? "border-red-400" : "border-gray-300"} 
                      focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              {/* OTP Field (only after step 1 success) */}
              {step === 2 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <Field
                      type="text"
                      name="otp"
                      placeholder="6-digit OTP"
                      className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 
                        border ${errors.otp && touched.otp ? "border-red-400" : "border-gray-300"} 
                        focus:ring-2 focus:ring-blue-300 outline-none`}
                    />
                  </div>
                  <ErrorMessage name="otp" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                className={`w-full ${
                  step === 1
                    ? "bg-gradient-to-r from-blue-400 to-purple-400"
                    : "bg-gradient-to-r from-green-400 to-emerald-500"
                } text-white py-2 rounded-lg font-semibold shadow-md hover:opacity-90 transition`}
                disabled={isSendingOtp} // disable while sending OTP
              >
                {step === 1 ? (isSendingOtp ? "Sending OTP..." : "Send OTP") : "Verify OTP"}
              </button>

              {/* Register Link */}
              {step === 1 && (
                <div className="flex justify-center text-sm text-gray-600 mt-3">
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="hover:text-gray-800"
                  >
                    Create Account
                  </button>
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
