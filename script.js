const xhr = new XMLHttpRequest();
const jokeTextArea = document.getElementById("joke");
const button = document.getElementById("get-joke");

function getJoke() {
  xhr.open("GET", "https://api.chucknorris.io/jokes/random");

  xhr.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      const joke = JSON.parse(this.responseText).value;
      jokeTextArea.textContent = joke;
    }
  };

  xhr.send();
}

button.addEventListener("click", getJoke);
