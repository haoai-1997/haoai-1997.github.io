const slider = document.getElementById("split");
const comparison = document.getElementById("comparison");

function updateComparison() {
  comparison.style.setProperty("--split", slider.value + "%");
  slider.setAttribute("aria-valuetext", slider.value + "% static and dynamic rendering revealed");
}
slider.addEventListener("input", updateComparison);
updateComparison();

const videos = Array.from(document.querySelectorAll("video"));
for (const player of videos) {
  player.addEventListener("play", () => {
    for (const other of videos) {
      if (other !== player && !other.paused) other.pause();
    }
  });
}
