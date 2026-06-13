import CustomerReview from "../customerreview/CustomerReview";
import Update from "../update/Update";
import "./rightside.scss";
const RightSide = () => {
  return (
    <div className="rightside">
      <div>
        <h3>Updates</h3>
        <Update />
      </div>
      <div>
        <h3>Customer Review</h3>
        <CustomerReview />
      </div>
    </div>
  );
};

export default RightSide;
