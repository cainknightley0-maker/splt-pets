const petImage = document.querySelector("#pet-image");
const foodImage = document.querySelector("#food-image");
const foodMenu = document.querySelector("#food-menu");
const petStage = document.querySelector(".pet-stage");
const petWindow = document.querySelector(".pet-window");
const isBrowserPreview = !window.petApp;

let pose = 0;
let mealTimer;
let dragPosition;
let previewOffset = { x: 0, y: 0 };

if (isBrowserPreview) {
  document.body.classList.add("browser-preview");
  document.querySelector("#quit-button").hidden = true;
  document.querySelector(".hint").textContent = "浏览器在线预览 · 拖动移动 · 右键喂食";
}

function setPetSize(width, height) {
  petImage.style.width = `${width}px`;
  petImage.style.height = `${height}px`;
}

document.querySelector("#stretch-button").addEventListener("click", () => {
  pose = (pose + 1) % 2;
  petImage.src = `../assets/pic${pose + 1}.svg`;
  setPetSize(170, 270);
});

document.querySelector("#squash-button").addEventListener("click", () => {
  pose = (pose + 1) % 2;
  petImage.src = `../assets/pic${pose + 1}.svg`;
  setPetSize(270, 165);
});

document.querySelector("#reset-button").addEventListener("click", () => {
  pose = 0;
  petImage.src = "../assets/pic1.svg";
  setPetSize(210, 230);
});

document.querySelector("#quit-button").addEventListener("click", () => {
  window.petApp?.quit();
});

petWindow.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || event.target.closest("button, .food-menu")) return;
  dragPosition = { x: event.screenX, y: event.screenY };
  petWindow.setPointerCapture(event.pointerId);
});

petWindow.addEventListener("pointermove", (event) => {
  if (!dragPosition) return;
  const deltaX = event.screenX - dragPosition.x;
  const deltaY = event.screenY - dragPosition.y;
  dragPosition = { x: event.screenX, y: event.screenY };
  if (window.petApp) {
    window.petApp.moveBy(deltaX, deltaY);
  } else {
    previewOffset.x += deltaX;
    previewOffset.y += deltaY;
    petWindow.style.transform = `translate(${previewOffset.x}px, ${previewOffset.y}px)`;
  }
});

petWindow.addEventListener("pointerup", () => {
  dragPosition = undefined;
});

petStage.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  const bounds = petStage.getBoundingClientRect();
  foodMenu.style.left = `${Math.max(4, Math.min(event.clientX - bounds.left, bounds.width - 150))}px`;
  foodMenu.style.top = `${Math.max(4, Math.min(event.clientY - bounds.top, bounds.height - 90))}px`;
  foodMenu.hidden = false;
});

document.addEventListener("pointerdown", (event) => {
  if (!foodMenu.contains(event.target) && event.button !== 2) {
    foodMenu.hidden = true;
  }
});

foodMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-food]");
  if (!button) return;

  clearInterval(mealTimer);
  foodImage.src = `../assets/${button.dataset.food}`;
  foodImage.hidden = false;
  foodImage.style.width = "70px";
  foodImage.style.height = "62px";
  foodImage.style.opacity = "1";
  foodMenu.hidden = true;

  let bite = 0;
  mealTimer = setInterval(() => {
    bite += 1;
    const size = Math.max(4, 70 - bite * 11);
    foodImage.style.width = `${size}px`;
    foodImage.style.height = `${Math.max(3, 62 - bite * 10)}px`;
    foodImage.style.opacity = `${Math.max(0, 1 - bite / 7)}`;
    if (bite === 7) {
      clearInterval(mealTimer);
      foodImage.hidden = true;
    }
  }, 300);
});
