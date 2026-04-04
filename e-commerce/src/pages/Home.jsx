import { useState } from "react";
import AddToCart from "../components/AddToCart";
import Categories from "../components/Categories";
import Pagination from "../components/Pagination";

function Home(props) {
  const {
    items,
    handleToggleCart,
    handleFilteredItems,
    selectedCategory,
    categories,
    itemsIsLoading,
    categoriesIsLoading,
  } = props;

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const handleCurrentPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (!itemsIsLoading || !categoriesIsLoading) {
    return (
      <>
        <div className="grid grid-cols-6 gap-5">
          <div className="col-span-1">
            <Categories
              handleFilteredItems={handleFilteredItems}
              selectedCategory={selectedCategory}
              handleCurrentPage={handleCurrentPage}
              categories={categories}
            ></Categories>
          </div>
          <table className="table col-span-5 min-h-118.75">
            <thead>
              <tr className="grid grid-cols-3">
                <th>Name</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 &&
                currentItems.map((item) => (
                  <tr key={item.id} className="grid grid-cols-3">
                    <td>{item.name}</td>
                    <td>{item.price}$</td>
                    <td>
                      <AddToCart
                        item={item}
                        handleToggleCart={handleToggleCart}
                      ></AddToCart>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center my-5">
          <Pagination
            itemsPerPage={itemsPerPage}
            totalItems={items.length}
            handleCurrentPage={handleCurrentPage}
            currentPage={currentPage}
          />
        </div>
      </>
    );
  }
  return (
    <div className="flex justify-center my-52">
      <span className="loading loading-spinner loading-xl text-amber-500"></span>
    </div>
  );
}

export default Home;
