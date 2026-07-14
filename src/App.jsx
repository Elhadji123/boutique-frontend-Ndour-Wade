import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Accueil from './pages/Accueil';
import ListeProduits from './pages/ListeProduits';
import DetailProduit from './pages/DetailProduit';
import ListeCategories from './pages/ListeCategories';

function App() {
    return (
        <BrowserRouter>
            <nav style={navStyle}>
                <Link to="/" style={linkStyle}>Accueil</Link>
                <Link to="/produits" style={linkStyle}>Produits</Link>
                <Link to="/categories" style={linkStyle}>Catégories</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/produits" element={<ListeProduits />} />
                <Route path="/produits/:id" element={<DetailProduit />} />
                <Route path="/categories" element={<ListeCategories />} />
            </Routes>
        </BrowserRouter>
    );
}

const navStyle = {
    display: 'flex',
    gap: '1.5rem',
    padding: '1rem 2rem',
    backgroundColor: '#1f2937',
};

const linkStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
};

export default App;