import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Hash, BookOpen, Calendar } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import api from "../utils/apiHandler";

// Validation schema
const RegisterSchema = Yup.object().shape({
  name: Yup.string().required("Full name is required"),
  branch: Yup.string().required("Branch is required"),
  rollNo: Yup.string().required("Roll number is required"),
  year: Yup.number()
    .typeError("Year must be a number")
    .required("Year is required"),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm your password"),
});

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 border border-gray-200">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Student Registration 🎓
        </h2>

        <Formik
          initialValues={{
            name: "",
            branch: "",
            rollNo: "",
            year: "",
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={RegisterSchema}
          onSubmit={async (values) => {
            const payload = {
              name: values.name,
              branch: values.branch,
              rollNo: values.rollNo,
              year: values.year,
              email: values.email,
              password: values.password,
            };
            console.log("Register Data:", payload);
            // debugger;
            try {
              const res = await api.post("/student/register", payload);
              if(res.data.message){
                alert(res.data.message)
                
              }
              console.log("res", res);
              navigate("/login");
            } catch (error) {
              console.log("error", error);
            }
          }}
        >
          {({ errors, touched }) => (
            <Form className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.name && touched.name
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Branch */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Branch
                </label>
                <div className="relative">
                  <BookOpen
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="text"
                    name="branch"
                    placeholder="CSE / ECE / MECH"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.branch && touched.branch
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="branch"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Roll Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Roll Number
                </label>
                <div className="relative">
                  <Hash
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="text"
                    name="rollNo"
                    placeholder="123456"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.rollNo && touched.rollNo
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="rollNo"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="text"
                    name="year"
                    placeholder="2024"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.year && touched.year
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="year"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.email && touched.email
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.password && touched.password
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-2.5 text-gray-400"
                    size={18}
                  />
                  <Field
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800
                               border ${
                                 errors.confirmPassword &&
                                 touched.confirmPassword
                                   ? "border-red-400"
                                   : "border-gray-300"
                               } focus:ring-2 focus:ring-blue-300 outline-none`}
                  />
                </div>
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-400 to-purple-400 text-white py-2 rounded-lg
                           font-semibold shadow-md hover:opacity-90 transition"
              >
                Register
              </button>

              {/* Extra Links */}
              <div className="text-center text-sm text-gray-600 mt-3">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="hover:text-gray-800 font-medium"
                >
                  Login here
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
