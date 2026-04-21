export default function Movies({
  user,
  setPage,
  movies,
  cart,
  setCart
}) {
  const addToCart = (movie) => {
    const exist = cart.find((i) => i.id === movie.id);

    if (exist) {
      setCart(
        cart.map((i) =>
          i.id === movie.id
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      );
    } else {
      setCart([...cart, { ...movie, qty: 1 }]);
    }
  };

  return (
    <div>
      <h2>Welcome {user?.username}</h2>

      <button onClick={() => setPage("cart")}>
        Cart ({cart.reduce((s, i) => s + i.qty, 0)})
      </button>

      <button onClick={() => setPage("login")}>
        Logout
      </button>

      <h3>Movies</h3>

      {movies.map((m) => (
        <div key={m.id}>
          <h4>{m.name}</h4>
          <p>₹{m.price}</p>
          <button onClick={() => addToCart(m)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}