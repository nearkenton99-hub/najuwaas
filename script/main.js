// Bahasa Indonesia + kata-kata romantis
// Bisa ganti via URL: ?name=Najuwa&age=21&nickname=Sayang&tone=puitis|manis|lucu

const $ = (s) => document.querySelector(s);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const qs = new URLSearchParams(location.search);

const CONFIG = {
  name: (qs.get("name") || $("#name")?.textContent?.trim() || "Sayang").replace(/\+/g, " "),
  nickname: (qs.get("nickname") || "cintaku").replace(/\+/g, " "),
  age: qs.get("age") ? Number(qs.get("age")) : null,
  tone: (qs.get("tone") || "puitis").toLowerCase(), // puitis | manis | lucu
  emojis: true,
};

function generateBirthdayLoveMessage(cfg = CONFIG) {
  const hearts = cfg.emojis ? " ❤️" : "";
  const ex = cfg.emojis ? " ✨" : "!";
  const ageLine = cfg.age
    ? `Selamat ulang tahun yang ke-${cfg.age}, ${cfg.name}!`
    : `Selamat ulang tahun, ${cfg.name}!`;

  const openers = [
    `Untuk ${cfg.name} yang jadi alasan senyumku setiap hari${hearts}`,
    `Hai ${cfg.nickname}, hari ini dunia terasa lebih hangat karena kamu lahir${hearts}`,
    `Di lautan waktu, detik ini milikmu, ${cfg.name}${hearts}`,
  ];

  const puitis = [
    `Terima kasih telah menjadi rumah paling hangat tempat hatiku pulang.`,
    `Kau adalah doa yang pelan-pelan dikabulkan, lalu jadi alasan aku percaya pada keajaiban.`,
    `Biarkan waktu berjalan, tapi cintaku padamu memilih untuk menetap.`,
    `Tanpamu, hariku seperti lagu tanpa nada—ada, tapi hampa.`,
    `Jika malam terasa panjang, namamu selalu jadi kalimat penenangku.`,
  ];

  const manis = [
    `Semoga harimu selembut pelukan dan semanis tawa kita.`,
    `Aku beruntung menyaksikanmu tumbuh dan bersinar setiap hari.`,
    `Setiap momen bersamamu seperti lagu favorit yang tak pernah membosankan.`,
    `Kamu sederhana, tapi selalu istimewa di kepalaku dan doaku.`,
    `Bahagiamu adalah rencana terbaikku hari ini dan seterusnya.`,
  ];

  const lucu = [
    `Kue boleh manis, tapi kamu tetap juaranya (maaf gula, kamu kalah).`,
    `Doaku: chatku selalu dibales cepat—biar cemburuku tidak kebanyakan drama.`,
    `Semoga tambah dewasa, tapi tetap gemas seperti pertama kali aku jatuh cinta.`,
    `Kalau cintaku kuukur, baterai HP bakal cepat habis—kebanyakan “100%”.`,
  ];

  const wishes = [
    `Semoga langkahmu dipeluk berani, dan semua mimpimu menemukan jalan pulang.`,
    `Semoga sehatmu kuat, rezekimu lapang, dan bahagiamu panjang.`,
    `Semoga semesta bersekongkol menghadirkan kejutan-kejutan baik untukmu.`,
  ];

  const promises = [
    `Aku akan tetap menggenggam tanganmu—hari ini, besok, dan seterusnya.`,
    `Jika kau lelah, bersandarlah; aku ingin jadi alasanmu bertahan.`,
    `Mari menua bersama, menulis kisah yang tak bosan kita baca ulang.`,
    `Aku memilihmu. Berkali-kali. Tanpa ragu.`,
  ];

  const closers = [
    `Aku mencintaimu, selalu, tanpa syarat${hearts}`,
    `Selamat merayakan dirimu, sayang. Bahagiamu bertambah, sedihmu berkurang${hearts}`,
    `Untuk semua hari yang sudah dan akan kita lewati: aku, kamu, dan cinta yang memilih tinggal${hearts}`,
  ];

  const bucket = cfg.tone === "manis" ? manis : cfg.tone === "lucu" ? lucu : puitis;

  const paragraphs = [
    `${pick(openers)}${ex}\n${ageLine}`,
    `${pick(bucket)} ${pick(bucket)}`,
    `${pick(wishes)}`,
    `${pick(promises)}`,
    `${pick(closers)}`,
  ];

  return paragraphs.join("\n\n");
}

function applyRomanceToDOM() {
  // sinkron nama dari URL kalau ada
  const nameNode = $("#name");
  if (nameNode) nameNode.textContent = CONFIG.name;

  const greet = $("#greetingText");
  if (greet) greet.textContent = `Namamu indah—setiap hurufnya seperti doa yang pelan-pelan dikabulkan.`;

  const three = document.querySelector(".three p");
  if (three) three.textContent = `Hari istimewamu tiba—selamat ulang tahun, cintaku! 🥳`;

  const hbdBox = document.getElementsByClassName("hbd-chatbox")[0];
  if (hbdBox) hbdBox.textContent = generateBirthdayLoveMessage();

  const wishTitle = document.getElementsByClassName("wish-hbd")[0];
  if (wishTitle) wishTitle.textContent = `Selamat Ulang Tahun, ${CONFIG.name}!`;

  const wishText = $("#wishText") || document.querySelector(".wish h5");
  if (wishText) wishText.textContent = `Semoga setiap mimpi menemukan jalannya—aku akan menemani, bukan hanya hari ini.`;

  // narasi bagian 5
  const idea1 = $(".idea-1");
  const idea2 = $(".idea-2");
  const idea3 = $(".idea-3");
  const idea4 = $(".idea-4");
  const idea5 = $(".idea-5");
  const idea6 = $(".idea-6");
  if (idea1) idea1.textContent = `Tadinya aku mau kirim ucapan biasa.`;
  if (idea2) idea2.textContent = `Tapi aku berhenti.`;
  if (idea3) idea3.innerHTML = `Aku sadar, aku ingin melakukan sesuatu yang<br><strong>lebih spesial</strong>.`;
  if (idea4) idea4.textContent = `Karena,`;
  if (idea5) idea5.innerHTML = `Kamu itu <strong>spesial</strong> <span>:)</span>`;
  if (idea6) idea6.innerHTML = `<span>S</span><span>O</span>`;
}

function showLetterPopup() {
  const msg = generateBirthdayLoveMessage();
  Swal.fire({
    title: `Untuk ${CONFIG.name} 💌`,
    html: `<div style="text-align:left;line-height:1.75;white-space:pre-wrap">${msg}</div>`,
    confirmButtonText: "Terima kasih, Sayang 💖",
    width: 720,
  });
}

// Minta izin musik + jalankan animasi
window.addEventListener("load", () => {
  Swal.fire({
    title: "Putar musik di latar belakang?",
    text: "Biar suasana makin romantis.",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Ya, putar",
    cancelButtonText: "Nanti saja",
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#666",
  }).then((res) => {
    if (res.isConfirmed) document.querySelector(".song")?.play();
    animationTimeline();
    setTimeout(showLetterPopup, 1100);
  });
});

function splitPerChar(el) {
  if (!el) return;
  el.innerHTML = `<span>${el.innerHTML.split("").join("</span><span>")}</span>`;
}

// GSAP timeline (versi GSAP3)
function animationTimeline() {
  applyRomanceToDOM();

  const textBox = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];
  splitPerChar(textBox);
  splitPerChar(hbd);

  const tl = gsap.timeline();
  const enter = { opacity: 0, y: 10 };

  tl.to(".container", { duration: 0.6, visibility: "visible" })
    .from(".one", { duration: 0.7, ...enter })
    .from(".two", { duration: 0.4, ...enter })
    .to(".one", { duration: 0.7, opacity: 0, y: 10 }, "+=3.2")
    .to(".two", { duration: 0.7, opacity: 0, y: 10 }, "-=0.9")
    .from(".three", { duration: 0.7, ...enter })
    .to(".three", { duration: 0.7, opacity: 0, y: 10 }, "+=2.6")
    .from(".four", { duration: 0.7, scale: 0.2, opacity: 0 })
    .from(".fake-btn", { duration: 0.3, scale: 0.2, opacity: 0 })
    .to(".hbd-chatbox span", { duration: 1.5, stagger: 0.05, visibility: "visible" })
    .to(".fake-btn", { duration: 0.1, backgroundColor: "rgb(127, 206, 248)" }, "+=3.6")
    .to(".four", { duration: 0.5, scale: 0.2, opacity: 0, y: -150 }, "+=1")
    .from(".idea-1", { duration: 0.7, opacity: 0, y: -20, rotationX: 5, skewX: "15deg" })
    .to(".idea-1", { duration: 0.7, opacity: 0, y: 20, rotationY: 5, skewX: "-15deg" }, "+=2.2")
    .from(".idea-2", { duration: 0.7, opacity: 0, y: -20, rotationX: 5, skewX: "15deg" })
    .to(".idea-2", { duration: 0.7, opacity: 0, y: 20, rotationY: 5, skewX: "-15deg" }, "+=2.2")
    .from(".idea-3", { duration: 0.7, opacity: 0, y: -20, rotationX: 5, skewX: "15deg" })
    .to(".idea-3 strong", { duration: 0.5, scale: 1.2, x: 10, backgroundColor: "rgb(21, 161, 237)", color: "#fff" })
    .to(".idea-3", { duration: 0.7, opacity: 0, y: 20, rotationY: 5, skewX: "-15deg" }, "+=2.2")
    .from(".idea-4", { duration: 0.7, opacity: 0, y: -20, rotationX: 5, skewX: "15deg" })
    .to(".idea-4", { duration: 0.7, opacity: 0, y: 20, rotationY: 5, skewX: "-15deg" }, "+=2.2")
    .from(".idea-5", { duration: 0.7, rotationX: 15, rotationZ: -10, skewY: "-5deg", y: 50, z: 10, opacity: 0 }, "+=1.2")
    .to(".idea-5 span", { duration: 0.7, rotation: 90, x: 8 }, "+=1.1")
    .to(".idea-5", { duration: 0.7, scale: 0.2, opacity: 0 }, "+=1.8")
    .from(".idea-6 span", { duration: 0.8, stagger: 0.2, scale: 3, opacity: 0, rotation: 15, ease: "expo.out" })
    .to(".idea-6 span", { duration: 0.8, stagger: 0.2, scale: 3, opacity: 0, rotation: -15, ease: "expo.out" }, "+=1.3")
    .fromTo(".baloons img", { opacity: 0.9, y: 1400 }, { duration: 2.5, stagger: 0.2, opacity: 1, y: -1000 })
    .from(".profile-picture", { duration: 0.5, scale: 3.5, opacity: 0, x: 25, y: -25, rotationZ: -45 }, "-=2")
    .from(".hat", { duration: 0.5, x: -100, y: 350, rotation: -180, opacity: 0 })
    .from(".wish-hbd span", { duration: 0.7, stagger: 0.1, opacity: 0, y: -50, rotation: 150, skewX: "30deg", ease: "elastic.out(1, 0.5)" })
    .to(".wish-hbd span", { duration: 0.7, stagger: 0.1, scale: 1, rotationY: 0, color: "#ff69b4", ease: "expo.out" }, "party")
    .from(".wish h5", { duration: 0.5, opacity: 0, y: 10, skewX: "-15deg" }, "party")
    .to(".eight svg", { duration: 1.5, stagger: 0.3, visibility: "visible", opacity: 0, scale: 80, repeat: 3, repeatDelay: 1.2 })
    .to(".six", { duration: 0.5, opacity: 0, y: 30, zIndex: -1 })
    .from(".nine p", { duration: 1, opacity: 0, y: -20, rotationX: 5, skewX: "15deg", stagger: 1.1 })
    .to(".last-smile", { duration: 0.5, rotation: 90 }, "+=1");

  const replay = $("#replay");
  if (replay && !replay._bound) {
    replay._bound = true;
    const restart = () => tl.restart();
    replay.addEventListener("click", restart);
    replay.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") restart(); });
  }
}
