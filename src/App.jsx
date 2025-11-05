import styled from "styled-components";
import Stcard from "./components/stCard/stcard";
import NdCard from "./components/ndCard/ndCard";
import RdCard from "./components/rdCard/rdCard";

export default function App() {
  return (
    <Container>
      <Stcard />
      <NdCard />
      <RdCard />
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
