
'use client'

import { Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import TrackItem from './TrackItem';
import MainLayout from '@/layouts/MainLayout';
import { useTypedSelector } from '@/hooks/useTypedSelector';
import { useActions } from '@/hooks/useActions';
import '../app/styles/album.css';

type Props = {
  id: string;
};

const AlbumPage = ({ id }: Props) => {
  const { fetchAlbums } = useActions();
  const { albums, error } = useTypedSelector((state) => state.album);
  const router = useRouter();

  useEffect(() => {
    fetchAlbums();
  }, []);

  const album = albums.find((a) => String(a.id) === String(id));

  if (!album) {
    return <div>Завантаження альбому...</div>;
  }
  return (
    <MainLayout>
      <div className="album-page">

        <Button
          className="album-back-button"
          onClick={() => router.push('/albums')}
        >
          ← Back to albums
        </Button>

        {error && (
          <div className="album-error">
            Error happens: {error}
          </div>
        )}

        <div className="album-details">

          <div className="album-cover-icon">
            ♪
          </div>

          <div className="album-details-info">
            <span className="album-label">
              YOUR COLLECTION
            </span>

            <h1>{album?.name || "Loading album..."}</h1>

            <p>{album?.description}</p>

            <span className="album-track-count">
              ♫ {album?.trackscounts || 0} tracks
            </span>
          </div>

        </div>

        <div className="album-tracks-section">

          <div className="album-tracks-heading">
            <h2>Album Tracks</h2>
            <span>{album?.tracks.length || 0}</span>
          </div>

          {!album?.tracks.length && (
            <div className="album-empty">
              <div className="album-empty-icon">♫</div>

              <h3>No tracks in this album</h3>

              <p>
                Add some music to your collection.
              </p>

              <Button
                className="album-add-button"
                onClick={() => router.push('/tracks')}
              >
                Go to Track List
              </Button>
            </div>
          )}

          <div className="album-tracks-list">
            {album?.tracks.map((track) => (
              <TrackItem
                key={track.id}
                track={track}
              />
            ))}
          </div>

        </div>

      </div>
    </MainLayout>
  );
};

export default AlbumPage;
