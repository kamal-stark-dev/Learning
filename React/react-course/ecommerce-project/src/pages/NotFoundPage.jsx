import Header from "../components/Header";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <>
      <Header />

      <div className="not-found-page">
        <h1 className="not-found-heading">ERORR 404: PAGE NOT FOUND</h1>
      </div>
    </>
  );
}

export default NotFoundPage;
