import Card from "react-bootstrap/Card";

function CardBootstrap({ label, children }) {
  return (
    <Card className="shadow-sm h-100">
      <Card.Header>
        <h5 className="mb-0">{label}</h5>
      </Card.Header>
      <Card.Body>{children}</Card.Body>
    </Card>
  );
}

export default CardBootstrap;
