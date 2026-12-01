document.addEventListener("DOMContentLoaded", () => {
  const lien = document.querySelector("#quit-link-wrapper a");
  const modaleEl = document.getElementById("quit-modal");
  if (!lien || !modaleEl) return;

  const modale = new bootstrap.Modal(modaleEl);

  lien.addEventListener("click", (event) => {
    const seulDansLaSalle = document.body.dataset.roomCount === "1";
    if (seulDansLaSalle) return;

    event.preventDefault();
    modale.show();
  });
});
