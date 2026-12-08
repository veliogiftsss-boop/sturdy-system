function adresHttps(wartosc) {
  try {
    const url = new URL(wartosc);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const koszyk = adresHttps(sprzedaz.koszyk);
const poprawnaCena = Number.isFinite(sprzedaz.cenaPLN) && sprzedaz.cenaPLN > 0;
const dostawa = sprzedaz.dostawa.trim();
const gotoweDoZakupu = koszyk && poprawnaCena && dostawa;

if (poprawnaCena) {
  document.getElementById("cena").textContent = new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
  }).format(sprzedaz.cenaPLN);
}

if (gotoweDoZakupu) {
  document.getElementById("dostawa").textContent = dostawa;
  document.getElementById("faq-dostawa").textContent = dostawa;
}

document.getElementById("kup").addEventListener("click", () => {
  if (gotoweDoZakupu) {
    window.location.assign(koszyk);
    return;
  }
  document.getElementById("zakup-dialog").showModal();
});

for (const pole of ["sprzedawca", "kontakt"]) {
  if (sprzedaz[pole]) document.getElementById(pole).textContent = sprzedaz[pole];
}
for (const [pole, etykieta] of Object.entries({
  regulamin: "Regulamin",
  prywatnosc: "Polityka prywatności",
  prawa: "Prawa konsumenta",
})) {
  const adres = adresHttps(sprzedaz[pole]);
  if (!adres) continue;
  const link = document.createElement("a");
  link.href = adres;
  link.textContent = etykieta;
  document.getElementById(pole).replaceWith(link);
}

const podglad = document.getElementById("podglad-dialog");
const obraz = podglad.querySelector("img");
const tytul = document.getElementById("podglad-tytul");
for (const link of document.querySelectorAll("[data-preview]")) {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    tytul.textContent = link.querySelector("span").firstChild.textContent.trim();
    obraz.src = link.href;
    obraz.alt = "Przykładowa strona e-booka — " + tytul.textContent;
    podglad.showModal();
  });
}

if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll(".problem-grid, .section-intro, .topic, .sample-grid, .audience > div, .offer-grid > div, .faq > div").forEach((element) => observer.observe(element));
}
