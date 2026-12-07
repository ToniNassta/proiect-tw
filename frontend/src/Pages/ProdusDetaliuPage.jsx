import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  fetchProdus,
  deleteProdus,
  fetchCategorii,
  updateProdus,
} from "../api.js";
import { ETICHETE_CERERE } from "../constants.js";
import styles from "./ProdusDetaliuPage.module.css";
import ProduseForm from "../components/ProduseForm.jsx";

export default function ProdusDetaliuPage() {
  const navigate = useNavigate();
  const { id } = useParams(); // text din URL, de exemplu "3"
  const [produs, setProdus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [editare, setEditare] = useState(false);

  // Se reîncarcă dacă se schimbă id-ul din adresă
  useEffect(() => {
    let ignore = false;

    Promise.all([fetchProdus(id), fetchCategorii()])
      .then(([dateProdus, dateCategorii]) => {
        if (!ignore) {
          setProdus(dateProdus);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updateProdus(produs.id, modificari);
    setProdus(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${produs.numeProdus}”?`)) return;
    try {
      await deleteProdus(produs.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  // clasele globale (panel, info, error, badge) raman scrise ca text
  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !produs) {
    return (
      <section className={`panel ${styles.detail}`}>
        <p className="error" data-testid="error">
          Produsul nu a putut fi încărcat: {error}
        </p>
        <Link to="/" className={styles.inapoi}>
          ← Înapoi la listă
        </Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.inapoi}>
        ← Înapoi la listă
      </Link>
      {editare ? (
        <>
          <h2>Editează Produs</h2>
          <ProduseForm
            categorii={categorii}
            initial={produs}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2
            className={!produs.statusInStoc ? styles.done : undefined}
            data-testid="detail-title"
          >
            {produs.numeProdus}
          </h2>

          <dl className={styles.detalii}>
            <dt>Cerere</dt>
            <dd>
              <span className={`badge badge-${produs.statusCerere}`}>
                {ETICHETE_CERERE[produs.statusCerere]}
              </span>
            </dd>

            <dt>Stoc</dt>
            <dd
              className={
                produs.statusInStoc ? styles["in-stoc"] : styles["fara-stoc"]
              }
            >
              {produs.statusInStoc ? "In stoc" : "Indisponibil in stoc"}
            </dd>

            <dt>ID</dt>
            <dd>{produs.id}</dd>

            <dt>Categorie</dt>
            <dd>{produs.categorie_nume ?? "Fără categorie"}</dd>

            <dt>Creat la</dt>
            <dd>{new Date(produs.created_at).toLocaleString("ro-RO")}</dd>
          </dl>
          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}
          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              className={styles.sterge}
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
