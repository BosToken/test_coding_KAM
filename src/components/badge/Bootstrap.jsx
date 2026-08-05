import Badge from "react-bootstrap/Badge";

function BadgeBootstrap({ bg, children }) {
  return (
    <Badge
      bg={bg}
    >
      {children}
    </Badge>
  );
}

export default BadgeBootstrap;
