import React from "react";

export default function Product({ product }) {
  return (
    <div className=" card h-100    position-relative">
      <div className="inner-card text-light rounded-2 p-3 bg-main h-100 ">
        <img className="img-fluid" src={product.imageCover} alt="" />
        <h2 className="text-capitalize py-3">
          title {product.title.split(" ").splice(0, 2).join(" ")}
        </h2>

        <p className="fw-bold fs-4">Price : {product.price}</p>
        <p className=" lh-lg">
          {product.description.split(" ").splice(0, 4).join(" ")}
        </p>
      </div>
      <div className="layer  position-absolute opacity-0 rounded-2 top-0 start-0 bottom-0 end-0">
        <i class="fa-solid fa-plus fa-2x"></i>
      </div>
    </div>
  );
}
