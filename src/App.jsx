import styled from "styled-components";
import sedanCar from "./assets/sedanCar.svg";
import suvCar from "./assets/suvCar.svg";
import luxuryCar from "./assets/luxuryCar.svg";

export default function App() {
  return (
    <Container>
      <CarCard bg="#E28625">
        <img src={sedanCar} alt="Sedan" />
        <h1>SEDANS</h1>
        <p>
          Choose a sedan for its affordability and excellent fuel economy. Ideal
          for cruising in the city or on your next road trip.
        </p>
        <Button color="#E28625">Learn More</Button>
      </CarCard>

      <CarCard bg="#006971">
        <img src={suvCar} alt="SUV" />
        <h1>SUVS</h1>
        <p>
          Take an SUV for its spacious interior, power, and versatility. Perfect
          for your next family vacation and off-road adventures.
        </p>
        <Button color="#006971">Learn More</Button>
      </CarCard>

      <CarCard bg="#004140">
        <img src={luxuryCar} alt="Luxury" />
        <h1>LUXURY</h1>
        <p>
          Cruise in the best car brands without the bloated prices. Enjoy the
          enhanced comfort of a luxury rental and arrive in style.
        </p>
        <Button color="#004140">Learn More</Button>
      </CarCard>
    </Container>
  );
}

const Container = styled.div`
  font-family: "Big Shoulders";
  max-width: 920px;
  height: 500px;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  color: white;

  @media (max-width: 730px) {
    height: 420px;
    grid-template-columns: 1fr;
  }
`;

const CarCard = styled.div`
  background-color: ${(props) => props.bg};

  img {
    margin-top: 48px;
    margin-bottom: 35px;
    margin-left: 48px;

    @media (max-width: 730px) {
      margin-top: 10px;
      margin-bottom: -25px;
      width: 80px;
      height: 80px;
    }
  }

  h1 {
    margin-left: 48px;
    font-size: 40px;

    @media (max-width: 730px) {
      font-size: 36px;
    }
  }

  p {
    font-family: "Lexend Deca";
    margin-left: 48px;
    margin-right: 45px;
    font-size: 15px;
    line-height: 25px;
    letter-spacing: 0.5px;

    @media (max-width: 730px) {
      width: 350px;
      font-size: 25px;
      line-height: 28px;
    }
  }
`;

const Button = styled.button`
  margin-left: 48px;
  margin-top: 35px;
  padding: 12px 31px;
  border-radius: 25px;
  border: none;
  color: ${(props) => props.color};
  background-color: white;
  cursor: pointer;
  transition: 0.2s;

  &:active {
    background-color: inherit;
    border: 1px solid white;
    color: white;
  }

  @media (max-width: 730px) {
    margin-bottom: 1%;
  }
`;
