const forma = document.getElementById("forma");
const potvrda = document.getElementById("potvrda");

// Prikazuje samo opcije za izabranu uslugu
function prikaziOpcije() {
  const usluga = forma.elements.usluga.value;
  forma.querySelectorAll("[data-za]").forEach((grupa) => {
    const treba = grupa.dataset.za === usluga;
    grupa.hidden = !treba;
    grupa.disabled = !treba;
  });
}

// Ne dozvoljava izbor datuma koji je prošao
const danas = new Date();
danas.setMinutes(danas.getMinutes() - danas.getTimezoneOffset());
forma.elements.datum.min = danas.toISOString().slice(0, 10);

forma.elements.usluga.forEach((dugme) => dugme.addEventListener("change", prikaziOpcije));
prikaziOpcije();

// Prikazuje pregled termina posle slanja forme
forma.addEventListener("submit", (dogadjaj) => {
  dogadjaj.preventDefault();
  const p = new FormData(forma);
  const opcije = p.get("usluga") === "Manikir"
    ? `${p.get("duzina")} nokti, ${p.get("manikir")}`
    : p.get("pedikir");
  const datum = p.get("datum").split("-").reverse().join(".") + ".";
  const redovi = [
    `Usluga: ${p.get("usluga")} (${opcije})`,
    `Termin: ${datum} u ${p.get("vreme")}`,
    `Ime: ${p.get("ime")}`,
    "Ovo je studentski projekat, pa podaci nisu poslati niti sačuvani."
  ];

  potvrda.innerHTML = "<h2>Pregled termina</h2>";
  redovi.forEach((tekst) => {
    const red = document.createElement("p");
    red.textContent = tekst;
    potvrda.append(red);
  });
  forma.hidden = true;
  potvrda.hidden = false;
  potvrda.focus();
});
