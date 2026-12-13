import "./css/ProductCard.css";
import { Card, CardBody, CardTitle, CardText, Button } from "reactstrap";

function ProductCard({ product }) {
  return (
    <Card>
      <img
        src={product.image}
        alt={`${car.make} ${car.model}`}
        className="carImage"
      />

      <CardBody>
        <CardTitle tag="h5">
          {car.make} {car.model}
        </CardTitle>

        <CardText>
          <p>Year: {car.year}</p>
          <p>Price: {car.price}</p>
        </CardText>

        {car.available === true ? (
          <Button
            type="submit"
            className="w-100"
            style={{ backgroundColor: "#9fa5ab" }}
          >
            Book a Test
          </Button>
        ) : (
          <Button type="submit" className="w-100 bg-primary">
            Sold
          </Button>
        )}
      </CardBody>
    </Card>
  );
}

export default ProductCard;
