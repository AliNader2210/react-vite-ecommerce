import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

function ItemForm(props) {
  const { categories, handleAddItemToMenu, item, handleEditItem } = props;

  const navigate = useNavigate();

  useEffect(() => {}, [item]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    values: item
      ? {
          name: item.name,
          price: item.price,
          categoryId: item.categoryId,
        }
      : {
          name: "",
          price: "",
          categoryId: "1",
        },
  });

  const onSubmit = async (data) => {
    if (item) {
      const edittedItem = {
        ...data,
        price: +data.price,
        categoryId: +data.categoryId,
        count: 0,
        isAdded: false,
      };
      const res = await axios.put(
        `http://localhost:3000/items/${item.id}`,
        edittedItem,
      );
      handleEditItem(res.data);
      toast.success("Item Editted Successfully");
      navigate("/admin");
    } else {
      const newItem = {
        ...data,
        price: +data.price,
        categoryId: +data.categoryId,
        count: 0,
        isAdded: false,
      };
      const res = await axios.post("http://localhost:3000/items", newItem);
      handleAddItemToMenu(res.data);
      toast.success("Item Added Successfully");
      navigate("/admin");
    }
  };

  return (
    <div className="my-20 border p-8 rounded-2xl border-white/10 flex flex-col gap-4 w-sm m-auto">
      <div className="flex items-center gap-2 text-xl">
        {item ? (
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
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-7 text-orange-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        )}
        <p>{item ? "Edit Item" : "Add New Menu Item"}</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="label" htmlFor="Name">
            Name
          </label>
          <input
            id="Name"
            className="input outline-none"
            type="text"
            placeholder="e.g. Margherita Pizza"
            {...register("name", { required: true })}
          />
          {errors.name && (
            <span className="text-error text-sm">This field is required</span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label className="label" htmlFor="Price">
            Price
          </label>
          <input
            id="Price"
            className="input outline-none"
            type="number"
            placeholder="$0.00"
            {...register("price", { required: true })}
          />
          {errors.price && (
            <span className="text-error text-sm">This field is required</span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label className="label">Category</label>
          <select
            {...register("categoryId", { required: true })}
            className="select outline-none"
          >
            {categories
              .filter((category) => category.id)
              .map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>
          {errors.categoryId && (
            <span className="text-error text-sm">This field is required</span>
          )}
        </div>

        <button className="btn bg-amber-500 hover:bg-amber-600 w-full">
          {item ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
              Save
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              Add to Menu
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default ItemForm;
