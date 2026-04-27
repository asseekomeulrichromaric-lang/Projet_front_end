const nomInput = document.getElementById("nom") as HTMLInputElement;
const ageInput = document.getElementById("age") as HTMLInputElement;
const bouton = document.getElementById("btn") as HTMLButtonElement;

const dNom = document.getElementById("d-nom") as HTMLSpanElement;
const dAge = document.getElementById("d-age") as HTMLSpanElement;
const dStatut = document.getElementById("d-statut") as HTMLSpanElement;
const message = document.getElementById("message") as HTMLParagraphElement;

bouton.addEventListener("click", () => {
  const nom = nomInput.value;
  const age = Number(ageInput.value);

  if (nom === "" || isNaN(age)) {
    message.textContent = "Veuillez remplir correctement les champs.";
    return;
  }

  // Remplir le dashboard
  dNom.textContent = nom;
  dAge.textContent = age.toString();

  if (age >= 18) {
    dStatut.textContent = "Majeur";
    message.textContent = `Bienvenue ${nom}, vous êtes adulte.`;
  } else {
    dStatut.textContent = "Mineur";
    message.textContent = `Salut ${nom}, tu es encore jeune.`;
  }
});