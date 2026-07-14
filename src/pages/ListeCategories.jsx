import { useEffect, useState } from 'react';
import api from '../api';

function ListeCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        api.get('/categories')
            .then((response) => {
                setCategories(response.data);
                setLoading(false);
            })
            .catch((error) => {
                setErreur('Impossible de charger les catégories.');
                setLoading(false);
                console.error(error);
            });
    }, []);

    if (loading) return <p style={{ padding: '2rem' }}>Chargement des catégories...</p>;
    if (erreur) return <p style={{ padding: '2rem', color: 'red' }}>{erreur}</p>;

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Nos Catégories</h1>
            <div style={{ marginTop: '1rem' }}>
                {categories.map((categorie) => (
                    <div key={categorie.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' }}>
                        <h3>{categorie.nom}</h3>
                        <p>{categorie.description}</p>
                        <p style={{ fontSize: '0.85rem', color: '#666' }}>
                            {categorie.produits?.length || 0} produit(s)
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListeCategories;