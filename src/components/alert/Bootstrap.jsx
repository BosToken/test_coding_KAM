import Alert from "react-bootstrap/Alert";

function AlertBootstrap({ variant, onClose, children }) {
  return (
    
        <Alert variant={variant} dismissible onClose={onClose}>
          {children}
        </Alert>
    // <Card className="shadow-sm h-100">
    //   <Card.Header>
    //     <h5 className="mb-0">{label}</h5>
    //   </Card.Header>
    //   <Card.Body>{children}</Card.Body>
    // </Card>
  );
}

export default AlertBootstrap;
