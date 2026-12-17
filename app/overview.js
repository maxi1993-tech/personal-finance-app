// Accueil « Overview » : remplit le solde, les revenus et les dépenses avec le
// bloc « balance » de data.json, au format de la maquette ($4,836.00).

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Lit les données de l'application, servies à côté de la page.
async function loadBalance() {
  const response = await fetch("data.json");
  const data = await response.json();
  return data.balance;
}

// Écrit un montant au format $4,836.00, avec une possibilité de passer à la
// ligne après chaque virgule des milliers (<wbr>), utile quand le texte est
// très agrandi : le montant se lit toujours de la même façon.
function writeAmount(element, value) {
  const pieces = dollars
    .formatToParts(value)
    .flatMap((part) =>
      part.type === "group"
        ? [part.value, document.createElement("wbr")]
        : [part.value],
    );
  element.replaceChildren(...pieces);
}

// Écrit chaque montant dans la case qui porte son nom (data-balance).
function showBalance(balance) {
  for (const amount of document.querySelectorAll("[data-balance]")) {
    writeAmount(amount, balance[amount.dataset.balance]);
  }
}

showBalance(await loadBalance());
