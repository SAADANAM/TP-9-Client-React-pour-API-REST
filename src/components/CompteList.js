import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../config';

function CompteList() {
    const [accounts, setAccounts] = useState([]);

    useEffect(() => {
        axios.get(`${API_URL}/comptes`)
            .then(response => setAccounts(response.data))
            .catch(error => console.error(error));
    }, []);

    return (
        <div className="container mt-4">
            <h2>Liste des Comptes</h2>
            <table className="table table-bordered">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Solde</th>
                    <th>Date de Création</th>
                    <th>Type</th>
                </tr>
                </thead>
                <tbody>
                {accounts.map(account => (
                    <tr key={account.id}>
                        <td>{account.id}</td>
                        <td>{account.solde}</td>
                        <td>{account.dateCreation}</td>
                        <td>{account.type}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default CompteList;