import "./Categories.css";
import Categoriesj from "./Categoriesj.js";

function Categories() {
  return (
    <section className="categories">

      {
        Categoriesj.map((item) => (
          <div className="category-card" key={item.id}>
            <img src={item.image} alt="category" />
          </div>
        ))
      }

    </section>
  );
}

export default Categories;