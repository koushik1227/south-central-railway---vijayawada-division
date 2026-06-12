import Login from "./components/Login";
import MainDashboard from "./components/MainDashboard";

function App() {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    return <Login />;
  }

  return <MainDashboard />;
}

export default App;