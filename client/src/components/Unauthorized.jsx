function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-red-500">
          Access Denied
        </h1>

        <p className="mt-3 text-gray-600">
          Please login to access the dashboard.
        </p>

        <a
          href="/"
          className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Go to Login
        </a>
      </div>
    </div>
  );
}

export default Unauthorized;