import './App.css'
import Header from './Header'; 
import Footer from './Footer';
import ProductGrid from './ProductGrid';

function App() {
  return (
    <>
      <Header imgUrl="public/Screenshot_63.png" />
      <main className="main-content">
        <ProductGrid />
      </main>
      <Footer imgUrl="public/Screenshot_62.png" />
    </>
  )
}

export default App
