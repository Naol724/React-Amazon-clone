import { useEffect, useState } from "react";
import LayOut from "../../Components/LayOut/LayOut";
import Loader from "../../Components/Loader/Loader";
import ProductCard from "../../Components/Product/ProductCard";
import Classes from "./Results.module.css";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import {
  fetchProductsByCategory,
  searchProducts,
} from "../../Api/products";

function Results() {
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState([]);
  const { categoryName } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q");
  const categoryFilter = searchParams.get("cat");
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setIsLoading(true);

    const load = async () => {
      try {
        if (categoryName === "search" && searchQuery) {
          let mapped = await searchProducts(searchQuery);
          if (categoryFilter) {
            mapped = mapped.filter(
              (product) =>
                product.category?.toLowerCase() === categoryFilter.toLowerCase()
            );
          }
          setResults(mapped);
        } else {
          const mapped = await fetchProductsByCategory(categoryName);
          setResults(mapped);
        }
      } catch (err) {
        console.log(err);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [categoryName, searchQuery, categoryFilter]);

  const getPageTitle = () => {
    if (categoryName === "search" && searchQuery) {
      return `Results for "${searchQuery}"`;
    }
    return categoryName
      ? categoryName.replace(/-/g, " ")
      : "Results";
  };

  const getPageSubtitle = () => {
    if (categoryName === "search" && searchQuery) {
      return `${results.length} result${results.length === 1 ? "" : "s"} found`;
    }
    return `Category / ${categoryName}`;
  };

  return (
    <LayOut>
      <section className={Classes.results_section}>
        <div className={Classes.results_header}>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={Classes.back_button}
          >
            <FaArrowLeft />
            <span>Back</span>
          </button>
          <div className={Classes.title_section}>
            <h1>{getPageTitle()}</h1>
            <p>{getPageSubtitle()}</p>
          </div>
        </div>
        <hr className={Classes.divider} />

        {isLoading ? (
          <Loader />
        ) : (
          <div className={Classes.products_container}>
            {results?.length > 0 ? (
              results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  renderDesc={false}
                  renderAdd={true}
                />
              ))
            ) : (
              <div className={Classes.no_results}>
                <h3>No products found</h3>
                <p>Try adjusting your search terms or browse our categories.</p>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className={Classes.back_to_home_btn}
                >
                  Go Home
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </LayOut>
  );
}

export default Results;
