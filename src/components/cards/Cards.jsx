import { cardsData } from "../../data/data";
import Card from "../card/Card";
import "./cards.scss";
const Cards = () => {
  return (
    <div className="cards">
      {cardsData.map((card) => (
        <div className="parentContainer" key={card.id}>
          <Card
            id={card.id}
            title={card.title}
            color={card.color}
            barValue={card.barValue}
            value={card.value}
            png={card.png}
            series={card.series}
          />
        </div>
      ))}
    </div>
  );
};

export default Cards;
