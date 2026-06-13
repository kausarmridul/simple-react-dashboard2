import MainDash from "./components/maindash/MainDash";
import RightSide from "./components/rightside/RightSide";
import Sidebar from "./components/sidebar/Sidebar";

const App = () => {
  return (
    <>
      <div className="app">
        <div className="appGlass">
          <Sidebar />
          <MainDash />
          <RightSide />
        </div>
      </div>
    </>
  );
};

export default App;
