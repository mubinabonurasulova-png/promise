const card = document.querySelector(".cards");

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((json) => console.log(json))
  .catch((err) => console.log(err));

function Card(arr) {
  arr.forEach();
}
