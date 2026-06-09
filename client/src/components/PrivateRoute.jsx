import Unauthorized from "./Unauthorized";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Unauthorized />;

}

export default PrivateRoute;