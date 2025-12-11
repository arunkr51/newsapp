import React from "react";
import LazyImage from "./LazyImage";

export default function NewsItem({ title, description, url, pic, source, date }) {
  return (
    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12">
      <div className="card h-100 shadow-sm">

        {/* Lazy Loaded Image */}
        <LazyImage
          src={pic}
          alt={title}
          className="card-img-top"
          style={{ height: "180px", objectFit: "cover" }}
        />

        <div className="card-body d-flex flex-column">
          <h6 className="fw-bold">{title}</h6>

          <div className="text-muted small d-flex justify-content-between">
            <span>{source || "Unknown"}</span>
            <span>{new Date(date).toLocaleDateString()}</span>
          </div>

          <p className="mt-2 flex-grow-1">{description}</p>

          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark mt-auto"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
}
