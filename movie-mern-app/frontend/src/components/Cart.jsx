export default function Cart({ cart, setPage }) {
  const total = cart.reduce(
    (s, i) => s + i.price * i.qty,
    0
  );

  return (
    <div>
      <h2>Cart</h2>

      <button onClick={() => setPage("movies")}>
        Back
      </button>

      {cart.length === 0 ? (
        <p>No items</p>
      ) : (
        cart.map((i) => (
          <div key={i.id}>
            <h4>{i.name}</h4>
            <p>Qty: {i.qty}</p>
            <p>Total: ₹{i.price * i.qty}</p>
          </div>
        ))
      )}

      <hr />

      <h3>Total Price: ₹{total}</h3>
      <h3>
        Total Items:{" "}
        {cart.reduce((s, i) => s + i.qty, 0)}
      </h3>
    </div>
  );
}