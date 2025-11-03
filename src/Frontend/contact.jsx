import React, { useState } from "react";
import Header from "../Commun/Header";
import Hero from "../Commun/Hero";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/locationVoiture/src/Api/addContact.php",
        formData
      );

      if (res.data.status === "success") {
        alert("Message envoyé avec succès !");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        alert("Erreur : " + res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Erreur serveur. Veuillez réessayer plus tard.");
    }
  };

  return (
    <div>
      <Header />
      <main>
        <Hero
          preHeading="Qualité. Intégrité. Valeur."
          heading="Contactez-nous"
          text="Nous sommes à votre écoute pour toute question ou demande de réservation. 
              Forts de notre expérience et de notre engagement envers la qualité, 
              nous transformons vos besoins en solutions sur mesure, avec un service 
              fiable et transparent."
        />

        {/* Formulaire de contact */}
        <section className="section-9 py-5">
          <div className="container">
            <div className="section-header text-center">
              <h2>Contactez-nous</h2>
              <p>N’hésitez pas à nous laisser un message, nous vous répondrons rapidement.</p>
            </div>

            <div className="row justify-content-center">
              <div className="col-md-9">
                <div className="card shadow border-0 mb-3">
                  <div className="card-body p-5">
                    <form onSubmit={handleSubmit}>
                      <div className="row mt-3">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Nom</label>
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
                        <div className="col-md-6 mb-3">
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

                      <div className="row mb-3">
                        <div className="col-md-6 mb-3">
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
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Sujet</label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="form-control form-control-lg"
                            placeholder="Sujet"
                            required
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Message</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          rows="5"
                          placeholder="Votre message..."
                          required
                        ></textarea>
                      </div>

                      <button type="submit" className="btn btn-primary btn-lg mt-3 w-100">
                        Envoyer
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Contact;

