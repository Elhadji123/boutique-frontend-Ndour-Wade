import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function ListeProduits() {
    const [produits, setProduits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        api.get('/produits')
            .then((response) => {
                setProduits(response.data);
                setLoading(false);
            })
            .catch((error) => {
                setErreur('Impossible de charger les produits.');
                setLoading(false);
                console.error(error);
            });
    }, []);

    if (loading) return <p style={{ padding: '2rem' }}>Chargement des produits...</p>;
    if (erreur) return <p style={{ padding: '2rem', color: 'red' }}>{erreur}</p>;

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Nos Produits</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                {produits.map((produit) => (
                    <Link
                        key={produit.id}
                        to={`/produits/${produit.id}`}
                        style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', textDecoration: 'none', color: '#111' }}
                    >
                        <h3>{produit.nom}</h3>
                        <p>{Number(produit.prix).toLocaleString('fr-FR')} FCFA</p>
                        <p>Stock : {produit.stock}</p>
                        <p style={{ fontSize: '0.85rem', color: '#666' }}>
                            {produit.categorie?.nom}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default ListeProduits;