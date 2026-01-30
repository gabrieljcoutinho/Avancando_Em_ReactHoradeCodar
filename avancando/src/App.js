

import './App.css';

import City from './assets/city.jpg'
import ListRender from './components/ListRender.js';
import ManageData from './components/ManageData.js'; //Esta certo o caminho mas aparece como errado
import ConditionalRender from './components/ConditionalRender.js';
import { Fragment, useState } from 'react';
import CarDetails from './components/CarDetails.js';
import Container from './components/Container.js';
import ExecuteFunction from './components/ExecuteFunction.js'
import Message from './components/Message.js';
import ChangeMessageState from './components/ChangeMessageState.js';

function App() {

  const name = "Joaquim"
  const [userName] = useState("Maria");

  const cars = [
    {id: 1, brand: "Ferrari",  color:"Vermelho",  newCar: true, km: 0},
    {id: 2, brand: "Fusca",  color:"Azul",  newCar: false, km: 12650},
    {id: 3, brand: "Fox",  color:"Preto",  newCar: false, km: 120000},
  ];

  function showMessager(){
    console.log("Evento do componente pai!");
  }

  const [message, setMessage] = useState("")

  const handleMessage = (msg) => {
    setMessage(msg);
  }

  return (
   <div className="App">

      <h1>Avançando em React</h1>
      {/*Imagem em public*/}
      <div>
    <img src="/img1.jpg" alt="Paisagem" />
      </div>
      {/*Imagem em assets*/}
      <div>
        <img src={City} alt="Cidade" />
      </div>

{/* <ManageData/> */}
  <ListRender/>
  <ConditionalRender/>
  {/* <ShowUserName name={userName} /> */}
    <CarDetails brand="McLaren" km={100000} color="Preto" newCar={false}/>
    <CarDetails brand="Bugatti" color="Preto" km={0} newCar={false}/>
    <CarDetails brand="Ferrari" color="Vermelho" km={4500} newCar={false}/>
    {/*Loop em arrays de objetos*/}
    {cars.map((car) => {
        <CarDetails
        key={car.id}
        brand={car.brand}
        color={car.color}
        km={car.km}
        newCar={car.newCar}
        />
    })}
      <Fragment />
      {/*Children*/}
      <Container myValue="Testing">
    <p>E este é o conteúdo</p>
      </Container>

      <Container myValue="Testing2">
    <p>E este é o conteúdo</p>
      </Container>

      {/*Executar função*/}
    <ExecuteFunction myFunction={showMessager} />


   {/*State lift*/}

   <Message msg={Message}/>

   <ChangeMessageState handleMessage={handleMessage} />




   </div>
  );
}

export default App;
