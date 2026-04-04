import React from "react";
import ItemForm from "../components/ItemForm";

function CreateItem(props) {
  const { categories, handleAddItemToMenu, categoriesIsLoading } = props;

  if (categoriesIsLoading) {
    return (
      <div className="flex justify-center my-52">
        <span className="loading loading-spinner loading-xl text-amber-500"></span>
      </div>
    );
  }
  return (
    <div>
      <ItemForm
        categories={categories}
        handleAddItemToMenu={handleAddItemToMenu}
      />
    </div>
  );
}

export default CreateItem;
