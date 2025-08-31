import React from "react";

export default function Footer() {
  return (
    <footer className="bg-main pt-4 text-white text-center">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-md-6 col-lg-4">
            <div className="">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="">
              <h3>AROUND THE WEB</h3>
              <div className="media d-flex gap-3 mt-3 justify-content-center align-content-center">
                <span
                  style={{ width: "40px", height: "40px", cursor: "pointer" }}
                  className=" d-flex justify-content-center bg-main-hover  align-items-center rounded-circle border border-white"
                >
                  <i class="fa-brands fa-facebook"></i>
                </span>
                <span
                  style={{ width: "40px", height: "40px", cursor: "pointer" }}
                  className=" d-flex justify-content-center bg-main-hover align-items-center rounded-circle border border-white"
                >
                  <i class="fa-brands fa-linkedin"></i>
                </span>
                <span
                  style={{ width: "40px", height: "40px", cursor: "pointer" }}
                  className=" d-flex justify-content-center bg-main-hover align-items-center rounded-circle border border-white"
                >
                  <i class="fa-brands fa-github"></i>
                </span>
                <span
                  style={{ width: "40px", height: "40px", cursor: "pointer" }}
                  className=" d-flex justify-content-center bg-main-hover  align-items-center rounded-circle border border-white"
                >
                  <i class="fa-brands fa-youtube"></i>
                </span>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="">
              <h3>ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className=" py-4 mb-0" style={{ background: "#1A252F" }}>
        Copyright © Your Website 2021
      </p>
    </footer>
  );
}
