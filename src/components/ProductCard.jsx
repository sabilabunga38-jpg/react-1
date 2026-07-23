function ProductCard(props) {
  return (
    <div className="product-card">
      <img
        src={props.gambar}
        alt={props.nama}
      />

      <h3>{props.nama}</h3>

      <p>{props.harga}</p>
    </div>
  );
}

export default ProductCard;