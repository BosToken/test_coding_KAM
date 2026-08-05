import Button from "react-bootstrap/Button";

function ButtonBootstrap({ size, variant, children, onClick, disabled }) {
  return (
    <Button
      className="shadow-sm h-100"
      size={size}
      variant={variant}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </Button>
  );
}

export default ButtonBootstrap;
