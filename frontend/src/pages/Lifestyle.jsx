
import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";
import "./Lifestyle.css";

const subcategories = [
  {
    name: "Drinkware & Kitchen Essentials",
    description: "Beautiful essentials for your everyday kitchen.",
    image:
      "https://www.harrisscarfe.com.au/medias/top-kitchen-essentials-tools-guide-1.jpg?context=bWFzdGVyfHJvb3R8MTQ3NTc2NXxpbWFnZS9qcGVnfHJvb3QvaGQ5L2hjMi8yODkzMTEzMzI3NjE5MC90b3Ata2l0Y2hlbi1lc3NlbnRpYWxzLXRvb2xzLWd1aWRlLTEuanBnfGZjZGMxMTc1ODlkNTczOWE2OTMxZmI5MzZmMGY3YmI3MTFiODg2MjI1N2JhYTFhZGViMzNmNTY3MGE0ZWI4ZDQ",
  },
  {
    name: "Self-Care & Personal Care",
    description: "Little moments of comfort and self-care.",
    image:
      "https://digitalglow360.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-7-2026-at-10_58_22-PM-1024x683.png",
  },
  {
    name: "Bedroom & Relaxation",
    description: "Create a peaceful and cosy space to unwind.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700",
  },
  {
    name: "Travel & Everyday Essentials",
    description: "Thoughtful essentials for life on the go.",
    image:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700",
  },
  {
    name: "Fashion & Everyday Accessories",
    description: "Simple details to complete your everyday style.",
    image:
      "https://www.lamodame.com/cdn/shop/articles/818f7477-4668-45d3-9daa-30db03b8946e-3065159.webp?v=1785924131&width=533",
  },
];

function Lifestyle() {
  return (
    <main className="lifestyle-page">
      <section className="lifestyle-header">
        <Leaf size={20} />
        <span>THE OLIVE COLLECTION</span>
        <h1>Everyday Lifestyle</h1>
        <p>
          Thoughtful little essentials to make everyday living
          more beautiful.
        </p>
      </section>

      <section className="lifestyle-categories">
        <div className="lifestyle-heading">
          <span>EXPLORE LIFESTYLE</span>
          <h2>Shop by Collection</h2>
        </div>

        <div className="lifestyle-grid">
          {subcategories.map((category) => (
            <Link
              to={`/shop?category=Lifestyle&subcategory=${encodeURIComponent(
                category.name
              )}`}
              className="lifestyle-card"
              key={category.name}
            >
              <div className="lifestyle-image">
                <img src={category.image} alt={category.name} />
              </div>

              <div className="lifestyle-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span>
                  Explore Collection <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Lifestyle;
