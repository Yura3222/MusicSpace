
"use client";

import { useActions } from "@/hooks/useActions";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import MainLayout from "@/layouts/MainLayout";
import { ITrack } from "@/types/track";
import { Card, Grid, IconButton, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import "../styles/albums.css";
import $host from "@/app/api/axios";



export interface Album {
  description: string;
  trackCounts: number;
  tracks: ITrack[];
  _id: string;
  name: string;
}

const AlbumPage: FC = () => {
  const { fetchAlbums, searchAlbums } = useActions();
  const { albums, error } = useTypedSelector((state) => state.album);

  const [query, setQuery] = useState<string>("");
  const [timer, setTimer] = useState<NodeJS.Timeout | null>();

  const router = useRouter();

  useEffect(() => {
    fetchAlbums();
  }, []);

  const deleteAlbum = async (albumId: string) => {
    try {
  try {
  await $host.delete(`/album/${albumId}`);
} catch (error) {
  console.error(error);
}
      if (query.trim()) {
        searchAlbums(query);
      } else {
        fetchAlbums();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const search = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);

    if (timer) {
      clearTimeout(timer);
    }

    const newTimer = setTimeout(() => {
      searchAlbums(e.target.value);
    }, 500);

    setTimer(newTimer);
  };

  return (
    <MainLayout>
      <div className="albums-page">

        <div className="albums-header">
          <div>
            <span className="albums-label">YOUR COLLECTION</span>
            <h1>My Albums</h1>
            <p>Manage your personal music collection</p>
          </div>

          <button
            className="create-album-button"
            onClick={() => router.push("/albums/create")}
          >
            <span>+</span> Create Album
          </button>
        </div>

        <div className="albums-search">
          <TextField
            fullWidth
            value={query}
            onChange={search}
            placeholder="Search albums..."
            className="album-search-input"
          />
        </div>

        {error && (
          <div className="albums-error">
            Error happens: {error}
          </div>
        )}

        {albums.length === 0 ? (
          <div className="empty-albums">
            <h2>No albums found</h2>
            <p>Your music collection is currently empty.</p>

            <button
              className="create-album-button"
              onClick={() => router.push("/albums/create")}
            >
              Create your first album
            </button>
          </div>
        ) : (
          <div className="albums-list">
            {albums.map((album) => (
              <Card
                className="album-card"
                key={album._id}
                onClick={() => router.push(`/albums/${album._id}`)}
              >
                <div className="album-icon">
                  ♪
                </div>

                <div className="album-info">
                  <h3>{album.name}</h3>

                  <p>{album.description}</p>

                  <span>
                    {album.trackCounts} tracks
                  </span>
                </div>

                <IconButton
                  className="delete-album-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteAlbum(album._id);
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </Card>
            ))}
          </div>
        )}

      </div>
    </MainLayout>
  );
};

export default AlbumPage;
