const Form = document.querySelector("form");
const Input = document.querySelector(".input");
const Walking = document.querySelector(".walking__text");
const bicycle = document.querySelector(".bicycle__text");
const car = document.querySelector(".car__text");
const plan = document.querySelector(".plan__text");

const walkSpeed = 3.6;
const bicycleSpeed = 20;
const carSpeed = 70;
const planeSpeed = 800;

Form.addEventListener("submit", (e) => {  
  e.preventDefault();

  const speedLenght = Number(Input.value.trim());

  if (!speedLenght) {
    alert("Masofa kiriting!");
    return;
  }

  Walking.innerHTML = `${(speedLenght / walkSpeed).toFixed(2)} soat`;
  bicycle.innerHTML = `${(speedLenght / bicycleSpeed).toFixed(2)} soat`;
  car.innerHTML = `${(speedLenght / carSpeed).toFixed(2)} soat`;
  plan.innerHTML = `${(speedLenght / planeSpeed).toFixed(2)} soat`;

  Input.value = "";
});
