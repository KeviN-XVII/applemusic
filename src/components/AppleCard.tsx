import { Card } from "react-bootstrap";
import { type Track } from "../types";

interface CardProps {
  title: string;
  track: Track;
}

const AppleCard = function ({ title, track }: CardProps) {
  return (
    <Card
      style={{ cursor: "pointer", backgroundColor: "#1F1F1F", color: "white" }}
      className="mb-3"
    >
      <Card.Img
        variant="top"
        src={track.album.cover_medium}
        className="card-img-top"
      />
      <Card.Body>
        <Card.Title style={{ fontSize: "0.9rem" }}>{title}</Card.Title>
        <Card.Text className="text-white-50" style={{ fontSize: "0.9rem" }}>
          {track.artist.name}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};
export default AppleCard;
