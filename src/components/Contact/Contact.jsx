import React from "react";
import Star from "../Star/Star";

export default function Contact() {
  return (
    <div className="contact  py-3">
      <div className="container py-3 ">
        <h2 className="text-center text-uppercase text-main fs-1 fw-bold">
          {" "}
          contact section
        </h2>
        <Star color={"#2C3E50"} />
        <form action="" className=" m-auto">
          <input
            type="text"
            className="form-control mb-3 border-2 border-0 border-bottom "
            placeholder="userName"
            name="username"
          />
          <input
            type="text"
            className="form-control mb-3 border-2 border-0 border-bottom"
            placeholder="userAge"
          />
          <input
            type="text"
            className="form-control mb-3 border-2 border-0 border-bottom"
            placeholder="userName"
            name="age"
          />
          <input
            type="email"
            className="form-control mb-3 border-0 border-bottom"
            placeholder="userEmail"
            name="email"
          />
          <input
            type="password"
            className="form-control mb-3 border-2 border-0 border-bottom "
            placeholder="userPassword"
            name="password"
          />
          <button className="btn bg-sec mb-5 mt-3 text-white px-3 fw-bold " >Sent Message</button>
        </form>
      </div>
    </div>
  );
}
