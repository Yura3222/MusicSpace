import { ITrack } from "@/types/track";
import {
  Box,
  Button,
  Card,
  Grid,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import { FC, useEffect, useState } from "react";
import { Delete, Pause, PlayArrow } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useActions } from "@/hooks/useActions";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import DeleteIcon from "@mui/icons-material/Delete";
import { audio, playAudio } from "@/app/utils/audio";
import "../app/styles/TrackItem.css";
import $host from "@/app/api/axios";

interface TrackItemProps {
  track: ITrack;
  query?: string;
}

const TrackItem: FC<TrackItemProps> = ({ track, query }) => {
  const { fetchAlbums, searchTracks } = useActions();
  const { albums, error } = useTypedSelector((state) => state.album);
  useEffect(() => {
    fetchTracks();
    fetchAlbums();
  }, []);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const trackAlbums = albums.filter((al) =>
    al.tracks.some((t) => t.id === track.id),
  );

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const addTrackToAlbum = async (
    albumId: string,
    event: React.MouseEvent<HTMLElement>,
  ) => {
    event.stopPropagation();

    try {
      await $host.post("/album/add", {
        trackId: track.id,
        albumId,
      });

      fetchAlbums();
    } catch (e) {
      console.log(e);
    }
  };

  const deleteTrackFromAlbum = async (
    trackId: string,
    albumId: string,
    event: React.MouseEvent<HTMLElement>,
  ) => {
    event.stopPropagation();

    try {
      await $host.delete("/album/deleteTrack", {
        data: {
          trackId,
          albumId,
        },
      });

      fetchTracks();
    } catch (e) {
      console.log(e);
    }
  };

  const Increase = async (albumId: string) => {
    try {
      await $host.post("/album/increase", {
        albumId,
      });

      fetchAlbums();
    } catch (e) {
      console.log(e);
    }
  };

  const Dicrease = async (albumId: string) => {
    try {
      await $host.post("/album/dicrease", {
        albumId,
      });

      fetchAlbums();
    } catch (e) {
      console.log(e);
    }
  };
  const router = useRouter();
  const { playTrack, setActiveTrack, fetchTracks } = useActions();
  const { pause, active } = useTypedSelector((state) => state.player);

  const deleteTrack = async () => {
    try {
      await $host.delete(`/tracks/${track.id}`);

      if (query?.trim()) {
        searchTracks(query);
      } else {
        fetchTracks();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const listenAdd = async () => {
    try {
      await $host.post(`/tracks/listen/${track.id}`);
    } catch (e) {
      console.log(e);
    }

    fetchTracks();
  };

  const play = async (e: React.MouseEvent) => {
    e.stopPropagation();

    try {
      if (isActive) {
        if (audio.paused) {
          await playAudio(track.audio);
        } else {
          audio.pause();
        }

        return;
      }

      await playAudio(track.audio);

      setActiveTrack(track);
      playTrack();

      listenAdd();
    } catch (error) {
      console.error("Playback failed:", error);
    }
  };

  const isActive = track.id === active?.id;

  return (
    <Card
      className={`track-item ${isActive ? "track-item-active" : ""}`}
      onClick={(e) => {
        if (anchorEl) {
          e.stopPropagation();
          return;
        }

        router.push("/tracks/" + track.id);
      }}
    >
      {error && <h1>Error happens: {error}</h1>}

      <IconButton className="track-play" onClick={play}>
        {isActive && !pause ? <Pause /> : <PlayArrow />}
      </IconButton>

      <img
  className="track-picture"
  width={70}
  height={70}
  src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/${track.picture}`}
  alt={track.name}
/>

      <Grid className="track-info">
        <div className="track-name">{track.name}</div>
        <div className="track-artist">{track.artist}</div>
      </Grid>

      <Grid className="track-listens">{track.listens} listens</Grid>

      <Box className="track-album">
        <Button onClick={(e) => handleClick(e)} className="track-album-button">
          + Add to album
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            paper: {
              className: "track-menu",
            },
          }}
        >
          {albums.length === 0 && (
            <span className="track-no-albums">
              You have no albums, lets{" "}
              <span
                className="track-create-album"
                onClick={() => router.push("/albums/create")}
              >
                create
              </span>{" "}
              your first album!
            </span>
          )}

          {albums.map((album) => (
            <MenuItem
              key={album.id}
              onClick={(event) => {
                const exists = album.tracks.some((t) => t.id === track.id);

                if (exists) {
                  deleteTrackFromAlbum(track.id, album.id, event);
                  Dicrease(album.id);
                } else {
                  addTrackToAlbum(album.id, event);
                  Increase(album.id);
                }
              }}
            >
              {album.tracks.some((t) => t.id === track.id)
                ? `Delete from ${album.name}`
                : `Add to ${album.name}`}
            </MenuItem>
          ))}
        </Menu>
      </Box>

      <IconButton
        className="track-delete"
        onClick={(e) => {
          e.stopPropagation();
          deleteTrack();

          trackAlbums.forEach((album) => {
            Dicrease(album.id);
          });
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Card>
  );
};

export default TrackItem;
