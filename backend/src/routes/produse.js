import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaProdus } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un id trimis de client.

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapProduse(row) {
  return { ...row, statusInStoc: Boolean(row.statusInStoc) };
}

// JOIN cu categorii, ca răspunsul să conțină și numele categoriei
async function getProdus(id, userId) {
  const [rows] = await pool.query(
    `SELECT prod.id, prod.numeProdus, prod.statusInStoc, prod.statusCerere, prod.categorie_id,
            c.nume AS categorie_nume, prod.created_at
     FROM produse prod
     LEFT JOIN categorii c ON c.id = prod.categorie_id
     WHERE prod.id = ? AND prod.user_id = ?`,
    [id, userId],
  );
  return rows.length ? mapProduse(rows[0]) : null;
}

// Validează :id și încarcă elementul, sau răspunde cu 400 / 404
async function loadProdus(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const produs = await getProdus(id, req.user.id);
  if (!produs) {
    res.status(404).json({ error: "Produsul nu există" });
    return null;
  }
  return produs;
}

// GET /produseArr
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `SELECT prod.id, prod.numeProdus, prod.statusInStoc, prod.statusCerere, prod.categorie_id,
            c.nume AS categorie_nume, prod.created_at
     FROM produse prod
     LEFT JOIN categorii c ON c.id = prod.categorie_id
     WHERE prod.user_id = ?
     ORDER BY prod.statusInStoc ASC, prod.created_at DESC, prod.id DESC`,
    [req.user.id],
  );
  res.json(rows.map(mapProduse));
});

// GET /produseArr/:id
router.get("/:id", async (req, res) => {
  const produs = await loadProdus(req, res);
  if (produs) res.json(produs);
});

// POST /produseArr
router.post("/", async (req, res) => {
  const { erori, date } = valideazaProdus(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO produse (user_id, categorie_id, numeProdus, statusInStoc, statusCerere)
     VALUES (?, ?, ?, ?, ?)`,
    [
      req.user.id,
      date.categorie_id,
      date.numeProdus,
      date.statusInStoc,
      date.statusCerere,
    ],
  );
  res.status(201).json(await getProdus(result.insertId, req.user.id));
});

// PATCH /produseArr/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const produs = await loadProdus(req, res);
  if (!produs) return;

  const { erori, date } = valideazaProdus(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  if (Object.keys(date).length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  // Valorile vechi, peste care se pun doar câmpurile validate
  const nou = { ...produs, ...date };

  // SQL fix, fără ${}: toate valorile trec prin ?
  await pool.query(
    `UPDATE produse
     SET numeProdus = ?, statusInStoc = ?, statusCerere = ?, categorie_id = ?
     WHERE id = ? AND user_id = ?`,
    [
      nou.numeProdus,
      nou.statusInStoc,
      nou.statusCerere,
      nou.categorie_id,
      produs.id,
      req.user.id,
    ],
  );
  res.json(await getProdus(produs.id, req.user.id));
});

// DELETE /produseArr/:id
router.delete("/:id", async (req, res) => {
  const produs = await loadProdus(req, res);
  if (!produs) return;
  await pool.query("DELETE FROM produse WHERE id = ? AND user_id = ?", [
    produs.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;
