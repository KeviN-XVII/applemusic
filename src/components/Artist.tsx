import { useEffect, useState } from "react";
import { type Track, type ApiResponse } from "../types";
import AppleCard from "./AppleCard";
import { Col, Container, Row } from "react-bootstrap";

interface ArtistSongsProps {
  artistName: string;
}

const ArtistSongs = function ({ artistName }: ArtistSongsProps) {
  const [tracks, setTracks] = useState<Track[]>([]);
  const FetchArtist = function () {
    fetch(
      `https://striveschool-api.herokuapp.com/api/deezer/search?q=${artistName}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Errore nella risposta dell'API");
        }
        return response.json();
      })
      .then((data: ApiResponse) => {
        setTracks(data.data.slice(0, 6));
      })
      .catch((error) => {
        console.error("Errore durante il fetch:", error);
      });
  };
  useEffect(() => {
    FetchArtist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [artistName]);
  return (
    <Container>
      <Row>
        {tracks.map((track) => (
          <Col key={track.id} xs={4} md={3} lg={2}>
            <AppleCard title={track.title_short} track={track} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};
export default ArtistSongs;
