const petImage = document.querySelector("#pet-image");
const foodImage = document.querySelector("#food-image");
const heartImage = document.querySelector("#heart-image");
const foodMenu = document.querySelector("#food-menu");
const petSwitchButton = document.querySelector("[data-switch-pet]");
const petStage = document.querySelector(".pet-stage");
const petWindow = document.querySelector(".pet-window");
const isBrowserPreview = !window.petApp;

let mealTimer;
let dragPosition;
let previewOffset = { x: 0, y: 0 };
let heartAnimation;
let currentPet = 1;

if (isBrowserPreview) {
  document.body.classList.add("browser-preview");
  document.querySelector("#quit-button").hidden = true;
  document.querySelector(".hint").textContent = "浏览器在线预览 · 自动上下/左右压缩 · 右键喂食";
}

function showHeart() {
  heartAnimation?.cancel();
  heartImage.hidden = false;
  heartAnimation = heartImage.animate(
    [
      { opacity: 0, transform: "translate(-50%, 10px) scale(0.65)" },
      { opacity: 1, transform: "translate(-50%, -8px) scale(1.05)", offset: 0.2 },
      { opacity: 0, transform: "translate(-50%, -52px) scale(0.85)" }
    ],
    { duration: 2800, easing: "ease-out" }
  );
  heartAnimation.onfinish = () => {
    heartImage.hidden = true;
    heartAnimation = undefined;
  };
}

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
  petSwitchButton.textContent = currentPet === 1 ? "切换为章章" : "切换为鱿鱿";
  const bounds = petStage.getBoundingClientRect();
  foodMenu.style.left = `${Math.max(4, Math.min(event.clientX - bounds.left, bounds.width - 150))}px`;
  foodMenu.style.top = `${Math.max(4, Math.min(event.clientY - bounds.top, bounds.height - 130))}px`;
  foodMenu.hidden = false;
});

document.addEventListener("pointerdown", (event) => {
  if (!foodMenu.contains(event.target) && event.button !== 2) {
    foodMenu.hidden = true;
  }
});

foodMenu.addEventListener("click", (event) => {
  if (event.target.closest("[data-switch-pet]")) {
    currentPet = currentPet === 1 ? 2 : 1;
    petImage.src = `../assets/pic${currentPet}.svg`;
    petImage.alt = currentPet === 1 ? "鱿鱼桌宠" : "章鱼桌宠";
    petStage.setAttribute("aria-label", `${currentPet === 1 ? "鱿鱼" : "章鱼"}桌面宠物，右键选择食物`);
    petSwitchButton.textContent = currentPet === 1 ? "切换为章章" : "切换为鱿鱿";
    foodMenu.hidden = true;
    return;
  }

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
      showHeart();
    }
  }, 300);
});
