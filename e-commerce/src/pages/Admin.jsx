import { Link } from "react-router";
import Pagination from "../components/Pagination";
import { useState } from "react";

function Admin(props) {
  const {
    items,
    handleDelete,
    categories,
    itemsIsLoading,
    categoriesIsLoading,
  } = props;

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;
  const lastItemIndex = itemsPerPage * currentPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const currentItems = items.slice(firstItemIndex, lastItemIndex);

  const handleCurrentPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <Link
        to="/items/new"
        className="btn btn-circle bg-amber-500 hover:bg-amber-600 fixed right-5 bottom-5 size-14 text-2xl"
      >
        +
      </Link>
      {itemsIsLoading || categoriesIsLoading ? (
        <div className="min-h-118.75 flex justify-center items-center">
          <span className="loading loading-spinner loading-xl text-amber-500"></span>
        </div>
      ) : (
        <table className="table min-h-118.75">
          <thead>
            <tr className="grid grid-cols-5">
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 &&
              currentItems.map((item) => (
                <tr key={item.id} className="grid grid-cols-5">
                  <td>{item.name}</td>
                  <td>{item.price}$</td>
                  <td>
                    {
                      categories.find(
                        (category) => category.id === item.categoryId,
                      ).name
                    }
                  </td>
                  <td>
                    <Link to={`/items/${item.id}`} className="inline-block">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6 text-info"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                        />
                      </svg>
                    </Link>
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        handleDelete(item.id);
                        setCurrentPage(1);
                      }}
                      className="cursor-pointer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6 text-red-500"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
      <div className="flex justify-center my-5">
        <Pagination
          itemsPerPage={itemsPerPage}
          totalItems={items.length}
          currentPage={currentPage}
          handleCurrentPage={handleCurrentPage}
        />
      </div>
    </>
  );
}

export default Admin;
