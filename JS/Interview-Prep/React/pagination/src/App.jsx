import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  const PAGE_SIZE = 20;
  const numberOfPages = Math.ceil(totalProducts / PAGE_SIZE);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${currentPage * PAGE_SIZE}`,
      );

      if (!res.ok) {
        throw new Error("Failed to fetch products.");
      }

      const data = await res.json();

      setProducts(data.products);
      setTotalProducts(data.total);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage]);

  const selectPageHandler = (pageIdx) => {
    setCurrentPage(pageIdx);
  };

  function selectPrevPageHandler() {
    setCurrentPage((curr) => Math.max(curr - 1, 0));
  }

  function selectNextPageHandler() {
    setCurrentPage((curr) => Math.min(curr + 1, numberOfPages - 1));
  }

  if (loading) return <h2>Loading products...</h2>;

  if (error) return <h2>Error: {error}</h2>;

  if (products.length === 0) return <h2>No products found.</h2>;

  return (
    <div className="products">
      {products.map((product) => (
        <div key={product.id} className="products__single">
          <h3>{product.title}</h3>
          <p>${product.price}</p>
          <img src={product.thumbnail} alt={product.title} />
        </div>
      ))}

      {/* pagination */}
      <div className="products__pagination">
        <button onClick={selectPrevPageHandler} disabled={currentPage === 0}>
          Prev
        </button>

        {[...Array(numberOfPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => selectPageHandler(i)}
            className={currentPage === i ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={selectNextPageHandler}
          disabled={currentPage >= numberOfPages - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
