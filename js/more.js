let initBtn =document.querySelector("#initialisingBtn");
function init() {
  initBtn.innerText = "Tap to reveal"
  document.querySelector("#content").style.webkitFilter = "blur(100px)";
};
init();

initBtn.onclick = () => {
  initBtn.style.display = "none";
  document.querySelector("#content").style.webkitFilter = "blur(0px)"
  let bgSong = new Audio("/sound/ikLamha.mp3");
  bgSong.play();
}
let isBoxOpen = false;
document.querySelector("#name").onclick = function() {
  let soundEffect = new Audio("/sound/mai nhi bataunga.mp3");
  if (isBoxOpen === false) {
    document.querySelector("#name").innerText = "Mai nhi bataunga😤";
    soundEffect.play();
    isBoxOpen = true;
  } else {
    document.querySelector("#name").innerText = "Tap here to know my name";
    isBoxOpen = false;
  }
};