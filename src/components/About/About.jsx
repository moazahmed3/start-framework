import React from "react";
import Star from "../Star/Star";

export default function About() {
  return (
    <div className="about bg-sec text-center py-5 text-white">
      <div className="container py-5">
        <h2 className="text-capitalize fs-1 fw-bold">about component</h2>
        <Star color={"#fff"} />
        <div className="row g-3 mt-5">
          <div className="col-md-6">
            <div className="">
              <p className="lh-lg">
                {" "}
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="">
              <p className="lh-lg">
                {" "}
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
