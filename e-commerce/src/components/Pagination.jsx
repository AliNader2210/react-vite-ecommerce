import React from "react";

function Pagination(props) {
  const { itemsPerPage, totalItems, currentPage, handleCurrentPage } = props;

  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalItems / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="join">
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => handleCurrentPage(number)}
          className={`join-item btn ${currentPage === number ? "bg-amber-500" : ""}`}
        >
          {number}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
