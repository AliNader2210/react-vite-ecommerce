import ItemForm from "../components/ItemForm";
import { useParams } from "react-router";

function EditItem(props) {
  const {
    categories,
    items,
    handleEditItem,
    itemsIsLoading,
    categoriesIsLoading,
  } = props;

  const params = useParams();

  const itemToBeEditted = items.find((item) => item.id === params.id);

  if (itemsIsLoading || categoriesIsLoading) {
    return (
      <div className="flex justify-center my-52">
        <span className="loading loading-spinner loading-xl text-amber-500"></span>
      </div>
    );
  }
  return (
    <div>
      {itemToBeEditted ? (
        <ItemForm
          categories={categories}
          item={itemToBeEditted}
          handleEditItem={handleEditItem}
        />
      ) : (
        <p className="text-5xl flex justify-center my-52">Item not Found</p>
      )}
    </div>
  );
}

export default EditItem;
