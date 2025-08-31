import axios from "axios";
import React, { useEffect, useState } from "react";
import Star from "../Star/Star";
import Loading from "../Loading/Loading";
import Product from "../Product/Product";

export default function Portfolio() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  async function getData() {
    setIsLoading(true);
    const { data } = await axios(
      "https://ecommerce.routemisr.com/api/v1/products"
    );
    setProducts(data.data);
    setIsLoading(false);
  }

  useEffect(() => {
    getData();
  }, []);

  if (isLoading) {
    return <Loading/>;
  }

  return (
    <div className="products py-5 bg-sec text-white">
      <div className="container py-5">
        <h2 className="text-uppercase fs-1 text-center fw-bold">
          portfolio component
        </h2>
        <Star color={"#fff"} />
        <div className="row g-4">
          {products.map((product, index) => {
            return (
              <div className="col-md-6 col-lg-4 " key={index}>
               <Product product={product} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
