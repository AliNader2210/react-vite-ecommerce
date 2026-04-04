import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Routes, Route } from "react-router";
import Cart from "./pages/Cart";
import { useEffect, useState } from "react";
import axios from "axios";
import Admin from "./pages/Admin";
import CreateItem from "./pages/CreateItem";
import EditItem from "./pages/EditItem";
import { toast, ToastContainer } from "react-toastify";

function App() {
  const [cartItems, setItems] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState(0);

  const [categories, setCategories] = useState([]);

  const [itemsIsLoading, setItemsIsLoading] = useState(true);
  const [categoriesIsLoading, setCategoriesIsLoading] = useState(true);

  useEffect(() => {
    const getItems = async () => {
      const res = await axios.get("http://localhost:3000/items");
      setItems(res.data);
      setItemsIsLoading(false);
    };
    getItems();
  }, []);

  useEffect(() => {
    const getCategories = async () => {
      const res = await axios.get("http://localhost:3000/categories");
      let cats = res.data.map((category) => ({
        ...category,
        id: +category.id,
      }));
      cats = cats.map((category) =>
        category.id === selectedCategory
          ? { ...category, isSelected: true }
          : category,
      );
      setCategories(cats);
      setCategoriesIsLoading(false);
    };
    getCategories();
  }, [selectedCategory]);

  const handleMinus = (id) => {
    let newItems = [...cartItems];
    const itemIdx = newItems.findIndex((item) => item.id === id);
    newItems[itemIdx] = {
      ...newItems[itemIdx],
      count: newItems[itemIdx].count - 1,
    };
    if (newItems[itemIdx].count === 0) {
      newItems = newItems.map((item) =>
        item.id === id ? { ...item, isAdded: !item.isAdded } : item,
      );
    }
    setItems(newItems);
  };

  const handlePlus = (id) => {
    const newItems = [...cartItems];
    const itemIdx = newItems.findIndex((item) => item.id === id);
    newItems[itemIdx] = {
      ...newItems[itemIdx],
      count: newItems[itemIdx].count + 1,
    };
    setItems(newItems);
  };

  const handleRemove = (id) => {
    let newItems = [...cartItems];
    newItems = newItems.map((item) =>
      item.id === id ? { ...item, isAdded: !item.isAdded } : item,
    );
    setItems(newItems);
  };

  const handleClearAll = () => {
    let newItems = [...cartItems];
    newItems = newItems.map((item) => {
      return { ...item, isAdded: false };
    });
    setItems(newItems);
  };

  const handleToggleCart = (id) => {
    const newItems = [...cartItems];
    const itemIdx = newItems.findIndex((item) => item.id === id);
    const newIsAdded = !newItems[itemIdx].isAdded;
    newItems[itemIdx] = {
      ...newItems[itemIdx],
      isAdded: newIsAdded,
      count: newIsAdded ? 1 : 0,
    };
    setItems(newItems);
  };

  const handleFilteredItems = (id) => {
    setSelectedCategory(id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/items/${id}`);
    setItems(cartItems.filter((item) => item.id !== id));
    toast.success("Item Deleted Successfully");
  };

  const handleAddItemToMenu = (newItem) => {
    const updatedItems = [newItem, ...cartItems];
    setItems(updatedItems);
  };

  const handleEditItem = (edittedItem) => {
    const newItems = [...cartItems];
    const itemIdx = newItems.findIndex((item) => item.id === edittedItem.id);
    newItems[itemIdx] = {
      ...edittedItem,
    };
    setItems(newItems);
  };

  const displayedItems = selectedCategory
    ? cartItems.filter((item) => item.categoryId === selectedCategory)
    : cartItems;

  return (
    <>
      <Navbar items={cartItems} />
      <div className="w-4/5 m-auto my-5">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                items={displayedItems}
                handleToggleCart={handleToggleCart}
                handleFilteredItems={handleFilteredItems}
                selectedCategory={selectedCategory}
                categories={categories}
                itemsIsLoading={itemsIsLoading}
                categoriesIsLoading={categoriesIsLoading}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                items={cartItems}
                handleMinus={handleMinus}
                handlePlus={handlePlus}
                handleRemove={handleRemove}
                handleClearAll={handleClearAll}
              />
            }
          />
          <Route
            path="/admin"
            element={
              <Admin
                items={cartItems}
                handleDelete={handleDelete}
                categories={categories}
                itemsIsLoading={itemsIsLoading}
                categoriesIsLoading={categoriesIsLoading}
              />
            }
          />
          <Route
            path="/items/new"
            element={
              <CreateItem
                categories={categories}
                handleAddItemToMenu={handleAddItemToMenu}
                categoriesIsLoading={categoriesIsLoading}
              />
            }
          />
          <Route
            path="/items/:id"
            element={
              <EditItem
                categories={categories}
                items={cartItems}
                handleEditItem={handleEditItem}
                itemsIsLoading={itemsIsLoading}
                categoriesIsLoading={categoriesIsLoading}
              />
            }
          />
        </Routes>
      </div>
      <ToastContainer position="top-left" theme="dark" />
    </>
  );
}

export default App;
