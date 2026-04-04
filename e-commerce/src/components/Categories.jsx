function Categories(props) {
  const { handleFilteredItems, handleCurrentPage, categories } = props;

  const handleCategorization = (id) => {
    handleFilteredItems(id);
    handleCurrentPage(1);
  };

  return (
    <div className="flex flex-col">
      {categories.map((category) => (
        <button
          onClick={() => handleCategorization(category.id)}
          key={category.id}
          className={
            category.isSelected
              ? "border p-2 cursor-pointer bg-amber-500"
              : "border p-2 cursor-pointer hover:bg-white/10 transition-all"
          }
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default Categories;
