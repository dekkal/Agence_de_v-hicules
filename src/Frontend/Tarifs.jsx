import React, { useState } from "react";
import Hero from "../Commun/Hero";
import Header from "../Commun/Header";

function Tarifs() {
  const [jours, setJours] = useState("");
  const [resultat, setResultat] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");

  const calculer = async () => {
    if (!jours || jours <= 0) {
      setErreur("Veuillez entrer un nombre de jours valide.");
      return;
    }

    setErreur("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/locationVoiture/src/Api/Tarifs.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jours }),
      });

      const data = await res.json();
      setResultat(data);
    } catch (error) {
      console.error(error);
      setErreur("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main>
        <Hero
          preHeading="Transparence. Simplicité. Confiance."
          heading="Nos Tarifs"
          text="Des prix clairs, sans surprise. Découvrez nos formules adaptées à tous vos besoins :
                location courte durée, longue durée ou véhicules premium. 
                Chez nous, la qualité rime avec accessibilité."
        />

        <section className="section-8">
          <div className="container py-5">
            <div className="col-md-9">
              <h1>Calculez vous-même votre total de location :</h1>

              <div className="card shadow border-0 mb-3">
                <div className="card-body p-5">
                  <div className="row mt-5">
                    <div className="col-md-6 mb-4">
                      <label htmlFor="jours" className="form-label">
                        Nombre de jours
                      </label>
                      <input
                        type="number"
                        id="jours"
                        min="1"
                        className="form-control form-control-lg"
                        placeholder="Entrez le nombre de jours"
                        value={jours}
                        onChange={(e) => setJours(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    className="btn btn-primary btn-lg mt-3"
                    onClick={calculer}
                    disabled={loading}
                  >
                    {loading ? "Calcul en cours..." : "Calculer"}
                  </button>

                  {erreur && <p className="text-danger mt-3">{erreur}</p>}

                  {resultat && (
                    <div className="mt-4 text-gray-800">
                      <p><strong>Total :</strong> {resultat.total} DA</p>
                      <p> <strong>Remise :</strong> {resultat.remise} DA</p>
                      <p> <strong>Net à payer :</strong> {resultat.net} DA</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Tarifs;
