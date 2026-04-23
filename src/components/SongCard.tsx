import { Card, CardActionArea, CardContent, CardMedia, Typography } from "@mui/material";
import type { Song } from "../api/types";

export function SongCard(props: {
  song: Song;
  selected?: boolean;
  onSelect: (song: Song) => void;
}) {
  const { song } = props;

  return (
    <Card elevation={0} sx={{ backgroundColor: "transparent", border: "none" }}>
      <CardActionArea
        onClick={() => props.onSelect(song)}
        sx={{
          borderRadius: 3,
          border: props.selected ? "1px solid rgba(96,165,250,0.45)" : "1px solid rgba(96,165,250,0.12)",
          backgroundColor: props.selected ? "rgba(15,23,42,0.88)" : "rgba(8,17,32,0.72)",
          transition: "transform 140ms ease, border-color 140ms ease, background-color 140ms ease",
          "&:hover": {
            transform: "translateY(-2px)",
            borderColor: "rgba(96,165,250,0.32)",
            backgroundColor: "rgba(15,23,42,0.95)"
          },
          "&:hover .thumb": { filter: "brightness(1.06)" }
        }}
      >
        <CardMedia
          component="img"
          className="thumb"
          height="180"
          image={song.thumbnailUrl}
          alt={song.title}
          sx={{
            borderRadius: 3,
            objectFit: "cover",
            transition: "filter 120ms ease"
          }}
        />
        <CardContent sx={{ px: 1.25, py: 1.4 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }} noWrap title={song.title}>
            {song.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap title={song.artist}>
            {song.artist}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap title={`${song.album} - ${song.genre}`}>
            {song.album} - {song.genre}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
