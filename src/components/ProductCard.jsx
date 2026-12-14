import "../css/ProductCard.css";
import { Card, CardBody, CardTitle, CardText, Button } from "reactstrap";

function ProductCard({ product }) {
  return (
    <Card>
      <img
        src={product.thumbnail}
        alt={product.title}
        className="productImage"
      />

      <CardBody>
        <CardTitle tag="h5">{product.title}</CardTitle>

        <CardText>
          <p>{product.rating}</p>
          <p>{product.price}</p>
          <p>{`In ${product.category}`}</p>
        </CardText>

        {product.stock > 0 ? (
          <Button type="submit" className="w-100 bg-warning">
            Add to Cart
          </Button>
        ) : (
          <Button
            type="submit"
            className="w-100"
            style={{ backgroundColor: "#9FA5AB" }}
          >
            Sold Out
          </Button>
        )}
      </CardBody>
    </Card>
  );
}

export default ProductCard;
