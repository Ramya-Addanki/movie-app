import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Movies from "./components/Movies";
import Cart from "./components/Cart";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const movies = [
    { id: 1, name: "Avengers", price: 200 },
    { id: 2, name: "Batman", price: 180 },
    { id: 3, name: "Spider-Man", price: 220 },
    { id: 4, name: "Iron Man", price: 250 }
  ];

  return (
    <>
      {page === "login" && (
        <Login setPage={setPage} setUser={setUser} />
      )}

      {page === "register" && (
        <Register setPage={setPage} />
      )}

      {page === "movies" && (
        <Movies
          user={user}
          setPage={setPage}
          movies={movies}
          cart={cart}
          setCart={setCart}
        />
      )}

      {page === "cart" && (
        <Cart cart={cart} setPage={setPage} />
      )}
    </>
  );
}