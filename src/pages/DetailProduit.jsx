import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

function DetailProduit() {
    const { id } = useParams();
    const [produit, setProduit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        api.get(`/produits/${id}`)
            .then((response) => {
                setProduit(response.data);
                setLoading(false);
            })
            .catch((error) => {
                setErreur('Produit introuvable.');
                setLoading(false);
                console.error(error);
            });
    }, [id]);

    if (loading) return <p style={{ padding: '2rem' }}>Chargement...</p>;
    if (erreur) return <p style={{ padding: '2rem', color: 'red' }}>{erreur}</p>;

    return (
        <div style={{ padding: '2rem' }}>
            <Link to="/produits">← Retour aux produits</Link>
            <h1 style={{ marginTop: '1rem' }}>{produit.nom}</h1>
            <p><strong>Prix :</strong> {Number(produit.prix).toLocaleString('fr-FR')} FCFA</p>
            <p><strong>Stock :</strong> {produit.stock}</p>
            <p><strong>Catégorie :</strong> {produit.categorie?.nom}</p>
            <p>{produit.description}</p>
        </div>
    );
}

export default DetailProduit;