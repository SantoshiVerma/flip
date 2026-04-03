const box = document.getElementById("box");

function flip(direction) {
  switch (direction) {
    case "left":
      box.style.transform = "rotateY(-180deg)";
      box.innerText = "Flipped Left";
      break;

    case "right":
      box.style.transform = "rotateY(180deg)";
      box.innerText = "Flipped Right";
      break;

    case "top":
      box.style.transform = "rotateX(180deg)";
      box.innerText = "Flipped Top";
      break;

    case "bottom":
      box.style.transform = "rotateX(-180deg)";
      box.innerText = "Flipped Bottom";
      break;
  }
}

function resetBox() {
  box.style.transform = "rotate(0deg)";
  box.innerText = "Flip Me";
}