import { Router } from "express";
import { parseId, valideazaProdus } from "../validation.js";

const router = Router();

let produseArr = [
  {
    id: 1,
    numeProdus: "Aspirator Robot test1",
    statusInStoc: true,
    statusCerere: "mare",
  },
  {
    id: 2,
    numeProdus: "Masina de spalat vase",
    statusInStoc: false,
    statusCerere: "medie",
  },
  {
    id: 3,
    numeProdus: "Mixer de bucatarie electric",
    statusInStoc: true,
    statusCerere: "mica",
  },
  {
    id: 4,
    numeProdus: "Aspirator Robot test2",
    statusInStoc: true,
    statusCerere: "medie",
  },
];
let nextId = 5;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = produseArr.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Produsul nu există" });
  }
  return index;
}

// GET /produseArr
router.get("/", (req, res) => {
  res.json(produseArr);
});

// GET /produseArr/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(produseArr[index]);
});

// POST /produse
router.post("/", (req, res) => {
  const { erori, date } = valideazaProdus(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const produs = { id: nextId++, ...date };
  produseArr.push(produs);
  res.status(201).json(produs);
});

// PATCH /produseArr/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaProdus(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  produseArr[index] = { ...produseArr[index], ...date };
  res.json(produseArr[index]);
});

// DELETE /produseArr/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  produseArr.splice(index, 1);
  res.status(204).end();
});
export default router;
