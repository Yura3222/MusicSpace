
'use client'

import { Album } from "@/app/albums/page";
import { useActions } from "@/hooks/useActions";
import { useInput } from "@/hooks/useInput";
import { useTypedSelector } from "@/hooks/useTypedSelector";
import MainLayout from "@/layouts/MainLayout";
import { Button, Grid, TextField } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "../app/styles/TrackPage.css";

type Props = {
  id: string;
};

export const TrackPage = ({ id }: Props) => {
  const router = useRouter();
  const { tracks, error } = useTypedSelector((state) => state.track);
  const track = tracks.find((t) => t._id === id);

  const { fetchTracks } = useActions();

  useEffect(() => {
    fetchTracks();
  }, []);

  const username = useInput('');
  const text = useInput('');

  const addComment = async () => {
    if (!track) return;

    try {
      await axios.post("http://localhost:5000/tracks/comment", {
        username: username.value,
        text: text.value,
        trackId: track._id,
      });

      await fetchTracks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <MainLayout>
      <div className="track-page">

        <Button
          className="track-back-button"
          onClick={() => router.push("/tracks")}
        >
          ← Back to tracks
        </Button>

        {/* Track information */}

        <div className="track-header">

          <img
            className="track-cover"
            src={'http://localhost:5000/' + track?.picture}
            alt={track?.name || "Track cover"}
          />

          <div className="track-info">

            <span className="track-label">
              NOW PLAYING
            </span>

            <h1>{track?.name}</h1>

            <h2>{track?.artist}</h2>

            <div className="track-listens">
              <span>♫</span>
              {track?.listens} listens
            </div>

          </div>
        </div>

        {/* Track text */}

        <div className="track-description">
          <h2>Track Text</h2>
          <p>{track?.text || "No description available."}</p>
        </div>

        {/* Comments */}

        <div className="comments-section">

          <div className="comments-heading">
            <h2>Comments</h2>
            <span>{track?.comments?.length || 0}</span>
          </div>

          <div className="comment-form">

            <TextField
              {...username}
              label="Your name"
              placeholder="Enter your name..."
              fullWidth
              className="track-input"
            />

            <TextField
              {...text}
              label="Comment"
              placeholder="Write your comment..."
              fullWidth
              multiline
              rows={3}
              className="track-input"
            />

            <Button
              className="send-comment-button"
              onClick={addComment}
            >
              Send Comment
            </Button>

          </div>

          <div className="comments-list">

            {track?.comments?.length === 0 && (
              <div className="no-comments">
                No comments yet. Be the first!
              </div>
            )}

            {track?.comments?.map((comment) => (
              <div className="comment-card" key={comment._id}>

                <div className="comment-avatar">
                  {comment.username?.charAt(0).toUpperCase()}
                </div>

                <div className="comment-content">
                  <h3>{comment.username}</h3>
                  <p>{comment.text}</p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </MainLayout>
  );
};

export default TrackPage;
