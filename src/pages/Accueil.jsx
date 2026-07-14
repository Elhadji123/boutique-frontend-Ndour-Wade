import { Link } from 'react-router-dom';

function Accueil() {
    return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h1>Bienvenue à la Boutique Artisanale</h1>
            <p>Découvrez nos produits et catégories artisanales.</p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/produits" style={buttonStyle}>Voir les produits</Link>
                <Link to="/categories" style={buttonStyle}>Voir les catégories</Link>
            </div>
        </div>
    );
}

const buttonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#1f2937',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '6px',
};

export default Accueil;