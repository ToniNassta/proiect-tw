//Validare pe server: datele de la client nu sunt niciodată de încredere.
// ADAPT: câmpurile și valorile fixe ale temei proprii

export const CERERE = ["mare", "medie", "mica"];
const DENUMIRE_MAX = 100;
const CERERE_IMPLICITA = "medie";

export function valideazaProdus(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.numeProdus !== undefined) {
    if (typeof body.numeProdus !== "string" || body.numeProdus.trim() === "") {
      erori.push("denumirea produsului este obligatorie");
    } else if (body.numeProdus.trim().length > DENUMIRE_MAX) {
      erori.push(
        `denumirea produsului are maximum ${DENUMIRE_MAX} de caractere`,
      );
    } else {
      date.numeProdus = body.numeProdus.trim();
    }
  }

  if (!partial || body.statusCerere !== undefined) {
    const p = body.statusCerere ?? CERERE_IMPLICITA;
    if (!CERERE.includes(p)) {
      erori.push(
        `statusul de cerere trebuie să fie una din: ${CERERE.join(", ")}`,
      );
    } else {
      date.statusCerere = p;
    }
  }

  if (body.statusInStoc !== undefined) {
    if (typeof body.statusInStoc !== "boolean") {
      erori.push("statusInStoc trebuie să fie true sau false");
    } else {
      date.statusInStoc = body.statusInStoc;
    }
  } else if (!partial) {
    date.statusInStoc = true;
  }

  if (!partial || body.categorie_id !== undefined) {
    const c = body.categorie_id ?? null;
    if (c !== null && (!Number.isInteger(c) || c <= 0)) {
      erori.push("categorie_id trebuie să fie un id valid sau null");
    } else {
      date.categorie_id = c;
    }
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
