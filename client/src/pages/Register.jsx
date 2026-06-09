import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
const navigate = useNavigate();

const [form, setForm] = useState({
name: "",
email: "",
password: "",
confirmPassword: "",
});

const [errors, setErrors] = useState({});
const [serverMessage, setServerMessage] = useState("");
const [loading, setLoading] = useState(false);

const validateForm = () => {
const newErrors = {};


if (!form.name.trim()) {
  newErrors.name = "Name is required";
} else if (form.name.trim().length < 3) {
  newErrors.name =
    "Name must be at least 3 characters";
} else if (
  !/^[A-Za-z\s]+$/.test(form.name)
) {
  newErrors.name =
    "Name can contain only letters";
}


if (!form.email.trim()) {
  newErrors.email = "Email is required";
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    form.email
  )
) {
  newErrors.email =
    "Please enter a valid email";
}

if (!form.password.trim()) {
  newErrors.password =
    "Password is required";
} else if (
  !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
    form.password
  )
) {
  newErrors.password =
    "Password must contain uppercase, lowercase, number and special character";
}

if (!form.confirmPassword.trim()) {
  newErrors.confirmPassword =
    "Confirm password is required";
} else if (
  form.password !==
  form.confirmPassword
) {
  newErrors.confirmPassword =
    "Passwords do not match";
}

setErrors(newErrors);

return (
  Object.keys(newErrors).length === 0
);


};

const handleSubmit = async (e) => {
e.preventDefault();


setServerMessage("");

if (!validateForm()) return;

try {
  setLoading(true);

  await API.post(
    "/auth/register",
    {
      name: form.name,
      email: form.email,
      password: form.password,
    }
  );

  setServerMessage(
    "Registration Successful"
  );

  setTimeout(() => {
    navigate("/");
  }, 1500);

} catch (err) {
  setServerMessage(
    err.response?.data?.message ||
      "Registration Failed"
  );
} finally {
  setLoading(false);
}


};

return ( <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">


  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-slate-800">
        Create Account
      </h1>

    </div>

    {serverMessage && (
      <div className="mb-4 rounded-lg bg-blue-100 text-blue-700 px-4 py-3">
        {serverMessage}
      </div>
    )}

    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div>
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
          className={`w-full rounded-lg border p-3 ${
            errors.name
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-500">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
          className={`w-full rounded-lg border p-3 ${
            errors.email
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
          className={`w-full rounded-lg border p-3 ${
            errors.password
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors.password && (
          <p className="mt-1 text-sm text-red-500">
            {errors.password}
          </p>
        )}
      </div>

      <div>
        <input
          type="password"
          placeholder="Confirm Password"
          value={
            form.confirmPassword
          }
          onChange={(e) =>
            setForm({
              ...form,
              confirmPassword:
                e.target.value,
            })
          }
          className={`w-full rounded-lg border p-3 ${
            errors.confirmPassword
              ? "border-red-500"
              : "border-gray-300"
          }`}
        />

        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors.confirmPassword
            }
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 transition"
      >
        {loading
          ? "Creating Account..."
          : "Register"}
      </button>
    </form>

    <p className="mt-6 text-center text-sm text-gray-600">
      Already have an account?{" "}
      <Link
        to="/"
        className="font-semibold text-blue-600"
      >
        Login
      </Link>
    </p>
  </div>
</div>


);
}

export default Register;
