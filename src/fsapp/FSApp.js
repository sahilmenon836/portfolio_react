import { useState, useContext, createContext, useEffect } from "react";
import { Link } from "react-router-dom";
import UserChat from "./UserChat";

// Context for cart
const CartContext = createContext();

function Product({ id, name, price, stock }) {
  const { cartTotal, setCartTotal } = useContext(CartContext);
  const [qty, setQty] = useState(stock);

  const handleBuy = () => {
    if (qty > 0) {
      setQty(qty - 1);
      setCartTotal(cartTotal + 1);
    }
  };

  return (
    <div style={styles.product}>
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
      <p>Stock: {qty > 0 ? qty : "Out of stock"}</p>
      <button onClick={handleBuy} disabled={qty === 0}>
        {qty > 0 ? "Buy" : "Sold Out"}
      </button>
    </div>
  );
}

function ShoppingCart() {
  const { cartTotal } = useContext(CartContext);
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={styles.cart}>
      <h3>Shopping Cart</h3>
      {showPrompt && <p>Shop for products and add to cart!</p>}
      <p>Total items: {cartTotal}</p>
      {cartTotal > 0 && <button>Check Out Cart</button>}
    </div>
  );
}

export default function FSApp() {
  const [cartTotal, setCartTotal] = useState(0);

  const products = [
    { id: 1, name: "Laptop", price: 50000, stock: 3 },
    { id: 2, name: "Phone", price: 20000, stock: 5 },
    { id: 3, name: "Headphones", price: 2000, stock: 2 }
  ];

  return (
    <CartContext.Provider value={{ cartTotal, setCartTotal }}>
      <div style={styles.container}>
        <h1>FS Practical App</h1>
        <Link to="/" style={styles.backLink}>
          ← Back to Personal Website
        </Link>

        <div style={styles.layout}>
          <div style={styles.productPanel}>
            {products.map((p) => (
              <Product key={p.id} {...p} />
            ))}
          </div>
          <ShoppingCart />
        </div>

        {/* User Chat */}
        <UserChat />
      </div>
    </CartContext.Provider>
  );
}

// Styles
const styles = {
  container: {
    padding: "20px",
    textAlign: "center"
  },
  backLink: {
    display: "inline-block",
    marginBottom: "20px",
    textDecoration: "none",
    color: "blue"
  },
  layout: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  productPanel: {
    display: "flex",
    gap: "20px"
  },
  product: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    width: "200px"
  },
  cart: {
    border: "2px solid black",
    padding: "15px",
    borderRadius: "10px",
    width: "200px",
    textAlign: "left"
  }
};
