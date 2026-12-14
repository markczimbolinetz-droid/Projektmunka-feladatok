const kepek = [
  "CaseOh.png",
  "legoningjago.jpg",
  "verity.jpg",
  "vherry.jpg",
  "saywallahi.jpg",
  "fairs.jpg",
  "son.jpg",
  "sommato.png",
];

let kartyak = [...kepek, ...kepek];
let felforditott = [];
let zarva = false;
let lepesSzam = 0;
let parSzam = 0;

const palyaElem = document.getElementById("palya");
const lepesKijelzo = document.getElementById("lepesek");
const parKijelzo = document.getElementById("parok");
const ablakElem = document.getElementById("gyozelemAblak");
const vegsoLepesKijelzo = document.getElementById("vegsoLepesek");

function kever(tomb) {
  return tomb.sort(() => Math.random() - 0.5);
}

function palyaGeneralas() {
  palyaElem.innerHTML = "";
  kever(kartyak);
  kartyak.forEach((kepUtvonal, index) => {
    const kartya = document.createElement("div");
    kartya.classList.add("kartya");
    kartya.dataset.kep = kepUtvonal;
    kartya.dataset.index = index;

    const hatlap = document.createElement("div");
    hatlap.classList.add("lap", "hatlap");

    const elolap = document.createElement("div");
    elolap.classList.add("lap", "elolap");

    const kep = document.createElement("img");
    kep.src = kepUtvonal;

    const kepNeve = kepUtvonal.split(".").shift();
    kep.alt = `Memóriakártya kép: ${kepNeve}`;
    kep.width = 100;
    kep.height = 100;

    kep.style.width = "100%";
    kep.style.height = "100%";
    kep.style.objectFit = "cover";

    elolap.appendChild(kep);
    kartya.appendChild(hatlap);
    kartya.appendChild(elolap);

    kartya.addEventListener("click", lapForditas);
    palyaElem.appendChild(kartya);
  });
}

function lapForditas() {
  if (zarva) return;
  if (this.classList.contains("forditott")) return;
  if (
    felforditott.length === 1 &&
    this.dataset.index === felforditott[0].dataset.index
  )
    return;

  this.classList.add("forditott");
  felforditott.push(this);

  if (felforditott.length === 2) {
    lepesSzam++;
    lepesKijelzo.textContent = lepesSzam;
    ellenorzes();
  }
}

function ellenorzes() {
  let egyezik = felforditott[0].dataset.kep === felforditott[1].dataset.kep;

  if (egyezik) {
    parSzam++;
    parKijelzo.textContent = parSzam;
    felforditott = [];

    if (parSzam === kepek.length) {
      setTimeout(() => {
        vegsoLepesKijelzo.textContent = lepesSzam;
        ablakElem.style.display = "flex";
        ablakElem.setAttribute("aria-hidden", "false");
      }, 500);
    }
  } else {
    zarva = true;
    setTimeout(() => {
      felforditott[0].classList.remove("forditott");
      felforditott[1].classList.remove("forditott");
      felforditott = [];
      zarva = false;
    }, 1000);
  }
}

function ujJatek() {
  felforditott = [];
  zarva = false;
  lepesSzam = 0;
  parSzam = 0;
  lepesKijelzo.textContent = lepesSzam;
  parKijelzo.textContent = parSzam;
  ablakElem.style.display = "none";
  ablakElem.setAttribute("aria-hidden", "true");
  palyaGeneralas();
}

function ablakBezaras() {
  ablakElem.style.display = "none";
  ablakElem.setAttribute("aria-hidden", "true");
}

palyaGeneralas();
