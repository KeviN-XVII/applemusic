import { Card } from "react-bootstrap";

interface CardRadioProps {
  imageSrc: string;
  altText: string;
  text: string;
}

const CardRadio = ({ imageSrc, altText, text }: CardRadioProps) => {
  return (
    <Card
      text="light"
      style={{
        width: "100%",
        maxWidth: "200px",
        borderRadius: "8px",
        cursor: "pointer",
        backgroundColor: "#1F1F1F",
      }}
      className="mb-2"
    >
      <Card.Img
        variant="top"
        src={imageSrc}
        alt={altText}
        style={{
          height: "160px",
          objectFit: "cover",
          borderRadius: "8px 8px 0 0",
        }}
      />
      <Card.Body style={{ padding: "0.5rem 0" }}>
        <Card.Text
          style={{ fontSize: "0.9rem", margin: 0, whiteSpace: "normal" }}
        >
          {text}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default CardRadio;
