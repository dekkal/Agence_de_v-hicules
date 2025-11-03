import React, { useState } from "react";
import Header from "../Commun/Header";
import Hero from "../Commun/Hero";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import axios from "axios";

function Reservation() {
 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    duree: "",
    type: "",
    dateDebut: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation simple
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Veuillez remplir tous les champs obligatoires !");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/locationVoiture/src/Api/addReservation.php",
        formData
      );

      if (response.data.status === "success") {
        alert("Réservation enregistrée avec succès !");
        setFormData({
          name: "",
          email: "",
          phone: "",
          duree: "",
          type: "",
          dateDebut: "",
        });
      } else {
        alert("Une erreur est survenue lors de l’enregistrement.");
      }
    } catch (error) {
      console.error(error);
      alert("Erreur de connexion au serveur !");
    }
  };
  
 

  return (
    <>
      <Header />

      <main>
        <Hero
          preHeading="Rapide. Facile. Sécurisé."
          heading="Réservez votre véhicule en quelques clics"
          text="Choisissez la voiture qui vous convient, sélectionnez vos dates, et partez l’esprit tranquille. Notre système de réservation en ligne vous garantit un service transparent et sans surprise."
        />

        <div className="section-9">
          <div className="container py-5">
            <div className="col-md-9 mx-auto">
              <h1 className="mb-4">Réservez maintenant :</h1>

              <div className="card shadow border-0 mb-3">
                <div className="card-body p-5">
                  <form onSubmit={handleSubmit}>
                    {/* Nom & Email */}
                    <div className="row mt-3">
                      <div className="col-md-6 mb-4">
                        <label className="form-label">Nom complet</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          placeholder="Entrez votre nom"
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          placeholder="Entrez votre email"
                          required
                        />
                      </div>
                    </div>

                    {/* Téléphone & Durée */}
                    <div className="row mb-4">
                      <div className="col-md-6 mb-4">
                        <label className="form-label">Téléphone</label>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          placeholder="Numéro de téléphone"
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label">Durée (en jours)</label>
                        <input
                          type="number"
                          name="duree"
                          value={formData.duree}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          placeholder="Nombre de jours"
                        />
                      </div>
                    </div>

                    {/* Type & Date */}
                    <div className="row mb-4">
                      <div className="col-md-6 mb-4">
                        <Form.Group as={Row}>
                          <Form.Label as="legend" column sm={2}>
                            Type
                          </Form.Label>
                          <Col sm={10}>
                            <Form.Check
                              type="radio"
                              label="Touristique"
                              name="type"
                              value="Touristique"
                              checked={formData.type === "Touristique"}
                              onChange={handleChange}
                            />
                            <Form.Check
                              type="radio"
                              label="Utilitaire"
                              name="type"
                              value="Utilitaire"
                              checked={formData.type === "Utilitaire"}
                              onChange={handleChange}
                            />
                          </Col>
                        </Form.Group>
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label">À partir de</label>
                        <input
                          type="date"
                          name="dateDebut"
                          value={formData.dateDebut}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          required
                        />
                      </div>
                    </div>

                    <button className="btn btn-primary large mt-3">
                      Réservez
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Reservation;
