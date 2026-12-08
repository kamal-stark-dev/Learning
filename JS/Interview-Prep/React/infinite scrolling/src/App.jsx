import { useEffect, useState, useRef } from "react";
import CharacterList from "./components/CharacterList";
import "./App.css";

const SIZE = 12;

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [charactersData, setCharactersData] = useState([]);

  const [pageNumber, setPageNumber] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);
  const isFetching = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    async function getData() {
      try {
        isFetching.current = true;
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://dattebayo-api.onrender.com/characters?page=${pageNumber}&limit=${SIZE}`,
          { signal: controller.signal },
        );

        if (!res.ok) {
          throw new Error("Error fetching data.");
        }

        const data = await res.json();

        setCharactersData((prev) => {
          return [...prev, ...data.characters];
        });

        setHasMore(
          pageNumber * SIZE < data.total && data.characters.length > 0,
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          isFetching.current = false;
        }
      }
    }

    getData();

    return () => {
      controller.abort();
    };
  }, [pageNumber]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasMore &&
          !isFetching.current &&
          !loading
        ) {
          setPageNumber((prev) => prev + 1);
        }
      },
      {
        rootMargin: "200px",
        threshold: 0,
      },
    );

    const currentLoader = loaderRef.current;

    if (currentLoader) {
      observer.observe();
    }

    return () => observer.disconnect();
  }, [hasMore, loading]);

  if (loading && charactersData.length === 0) {
    return <h1>Loading...</h1>;
  }

  if (error && charactersData.length === 0) {
    return <h1>Error: {error}</h1>;
  }

  if (!loading && charactersData.length === 0) {
    return <h1>Characters list is empty.</h1>;
  }

  return (
    <div>
      <h1>Naruto Characters</h1>

      <CharacterList charactersData={charactersData} />

      <div
        ref={loaderRef}
        style={{
          height: "40px",
          margin: "20px 0",
          textAlign: "center",
        }}
      >
        {loading && <p>Loading more characters...</p>}

        {error && (
          <p>
            Error loading more: {error}
            <button onClick={() => setPageNumber((prev) => prev)}>Retry</button>
          </p>
        )}

        {!hasMore && <p>You have reached the end of the list.</p>}
      </div>
    </div>
  );
}
