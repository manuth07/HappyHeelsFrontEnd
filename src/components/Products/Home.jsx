import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../axios"; // Use your configured axios instance
import AppContext from "../../Context/Context";
import unplugged from "../../assets/unplugged.png";

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false);
  const [imageLoading, setImageLoading] = useState({});

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    if (data && data.length > 0) {
      const fetchImagesAndUpdateProducts = async () => {
        const updatedProducts = await Promise.all(
          data.map(async (product) => {
            try {
              // Use your API instance instead of direct axios
              const response = await API.get(
                `/product/${product.id}/image`,
                { responseType: "blob" }
              );
              
              if (response.data) {
                const imageUrl = URL.createObjectURL(response.data);
                return { ...product, imageUrl };
              } else {
                console.warn("No image data for product:", product.id);
                return { ...product, imageUrl: unplugged }; // Use placeholder
              }
            } catch (error) {
              console.error(
                "Error fetching image for product ID:",
                product.id,
                error
              );
              return { ...product, imageUrl: unplugged }; // Use placeholder on error
            }
          })
        );
        setProducts(updatedProducts);
      };

      fetchImagesAndUpdateProducts();
    }
  }, [data]);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  // Handle image loading states
  const handleImageLoad = (productId) => {
    setImageLoading(prev => ({ ...prev, [productId]: false }));
  };

  const handleImageError = (productId) => {
    setImageLoading(prev => ({ ...prev, [productId]: false }));
    // You can also set a fallback image here
  };

  if (isError) {
    return (
      <h2 className="text-center" style={{ padding: "18rem" }}>
        <img src={unplugged} alt="Error" style={{ width: '100px', height: '100px' }}/>
      </h2>
    );
  }

  return (
    <>
      <div className="grid" style={{ marginTop: "64px", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", padding: "20px" }}>
        {filteredProducts.length === 0 ? (
          <h2
            className="text-center"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            No Products Available
          </h2>
        ) : (
          filteredProducts.map((product) => {
            const { id, brand, name, price, productAvailable, imageUrl } = product;
            const isLoading = imageLoading[id] !== false;

            return (
              <div className={`card mb-3 product-card`} style={{ backgroundColor: productAvailable ? "#fff" : "#ccc" }} key={id}>
                <Link
                  to={`/product/${id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <div className="product-img-wrapper">
                    {isLoading && (<div className="loading-overlay">Loading...</div>)}
                    <img
                      src={imageUrl}
                      alt={name}
                      onLoad={() => handleImageLoad(id)}
                      onError={() => handleImageError(id)}
                      className="product-img"
                      style={{ display: isLoading ? 'none' : 'block' }}
                    />
                  </div>
                  <div className="card-body card-body-flex">
                    <div>
                      <h5 className="card-title product-title">
                        {name.toUpperCase()}
                      </h5>
                      <i className="card-brand brand-italic">
                        {"~ " + brand}
                      </i>
                    </div>
                    <hr className="hr-line" style={{ margin: "10px 0" }} />
                    <div className="home-cart-price">
                      <h5 className="card-text price-text">
                        <i className="bi bi-currency"></i>
                        Rs {price}
                      </h5>
                    </div>
                    <button
                      className="btn-hover color-9"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                      }}
                      disabled={!productAvailable}
                    >
                      {productAvailable ? "Add to Cart" : "Out of Stock"}
                    </button> 
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default Home;