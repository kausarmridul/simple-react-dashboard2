import Cards from "../cards/Cards";
import Tables from "../table/Table";
import "./maindash.scss";
const MainDash = () => {
  return (
    <>
      <div className="mainDash">
        <h1>Dashboard</h1>
        <Cards />
        <Tables />
      </div>
    </>
  );
};

export default MainDash;
