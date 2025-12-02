import API_URL from '../config';
import React, { useState } from 'react';
import axios from 'axios';

function CompteForm() {
    // État local du formulaire
    const [formData, setFormData] = useState({
        solde: '',
        dateCreation: '',
        type: 'COURANT',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            solde: parseFloat(formData.solde),
            dateCreation: formData.dateCreation,
            type: formData.type.toUpperCase(),
        };

        axios
            .post(`${API_URL}/comptes`, payload, {
                headers: { 'Content-Type': 'application/json' },
            })
            .then(() => {
                alert('✅ Compte ajouté avec succès !');
                window.location.reload(); // Recharge la liste des comptes
            })
            .catch((error) => {
                console.error('❌ Erreur lors de l'ajout du compte :', error);
                alert('Erreur : impossible d'ajouter le compte');
            });
    };

    return (
        <div className="container mt-4">
            <h2>Ajouter un Compte</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Solde</label>
                    <input
                        type="number"
                        name="solde"
                        className="form-control"
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Date de Création</label>
                    <input
                        type="date"
                        name="dateCreation"
                        className="form-control"
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Type</label>
                    <select
                        name="type"
                        className="form-select"
                        onChange={handleChange}
                        required
                    >
                        <option value="COURANT">Courant</option>
                        <option value="EPARGNE">Épargne</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-primary">
                    Ajouter
                </button>
            </form>
        </div>
    );
}

export default CompteForm;
