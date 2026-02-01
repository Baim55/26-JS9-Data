let inp = document.getElementById("inp");
let commentsBox = document.getElementById("comments");

let comments = [];
function serhYaz() {
  let kod = "";
  comments.push(inp.value);
  inp.value = "";
  comments.forEach(
    (c) =>
      (kod += ` <div class="bg-white p-4 rounded-xl shadow mb-3">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 shrink-0 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
          A
        </div>

        <div class="flex-1">
          <p class="font-semibold text-gray-800">Anonim</p>
          <p class="text-gray-700 mt-1">${c}</p>
        </div>
      </div>
    </div>`),
  );
  commentsBox.innerHTML = kod;
}

const btn = document.getElementById("katalogBtn");
const menu = document.getElementById("katalogMenu");

btn.onclick = (e) => {
  e.stopPropagation();
  menu.classList.toggle("hidden");
};

document.onclick = () => {
  menu.classList.add("hidden");
};

const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

function openDrawer() {
  overlay.classList.remove("hidden");
  drawer.classList.remove("-translate-x-full");
}

function closeDrawer() {
  overlay.classList.add("hidden");
  drawer.classList.add("-translate-x-full");
}

menuBtn?.addEventListener("click", openDrawer);
closeBtn?.addEventListener("click", closeDrawer);
overlay?.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});
