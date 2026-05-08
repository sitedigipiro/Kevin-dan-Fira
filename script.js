document.addEventListener("DOMContentLoaded", () => {

  function bukaUndangan() {
    document.getElementById("opening").style.display = "none";
    document.getElementById("main").style.display = "block";

    // play musik
    document.getElementById("music").play();

    const video = document.getElementById("heroVideo");
    const gif = document.getElementById("heroGif");

    // pastikan GIF hidden dulu
    gif.style.display = "none";

    // restart video dari awal
    video.currentTime = 0;

    // paksa play (biar gak skip di HP)
    video.play();

    // setelah video selesai
    video.onended = () => {
      video.style.display = "none";
      gif.style.display = "block";
    };
  }

  // biar bisa dipanggil dari HTML
  window.bukaUndangan = bukaUndangan;

});
// COUNTDOWN
const target = new Date("Dec 12, 2026 00:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const gap = target - now;

  const d = Math.floor(gap / (1000 * 60 * 60 * 24));
  const h = Math.floor((gap / (1000 * 60 * 60)) % 24);
  const m = Math.floor((gap / (1000 * 60)) % 60);
  const s = Math.floor((gap / 1000) % 60);

  document.getElementById("days").innerText = d;
  document.getElementById("hours").innerText = h;
  document.getElementById("minutes").innerText = m;
  document.getElementById("seconds").innerText = s;
}, 1000);

// UCAPAN LOCALSTORAGE
function tampilUcapan() {
  const data = JSON.parse(localStorage.getItem("ucapan")) || [];
  const list = document.getElementById("listUcapan");

  list.innerHTML = data.map(u => `
    <p><b>${u.nama}</b><br>${u.pesan}</p>
  `).join("");
}

function kirimUcapan() {
  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;

  let data = JSON.parse(localStorage.getItem("ucapan")) || [];
  data.push({ nama, pesan });

  localStorage.setItem("ucapan", JSON.stringify(data));

  tampilUcapan();
}

tampilUcapan();