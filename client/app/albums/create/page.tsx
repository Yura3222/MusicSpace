
"use client";

import { useInput } from "@/hooks/useInput";
import MainLayout from "@/layouts/MainLayout";
import { Button, TextField } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import "../../styles/createAlbum.css";
import $host from "@/app/api/axios";

const Page: FC = () => {
  const name = useInput("");
  const description = useInput("");
  const [error, setError] = useState<string>("");
  const router = useRouter();
  const [Loading, setLoading] = useState<boolean>(false)

  const createAlbumHandler = async () => {
  if (!name.value.trim() && !description.value.trim()) {
    setError("2error");
    return;
  }

  if (!name.value.trim()) {
    setError("name");
    return;
  }

  if (!description.value.trim()) {
    setError("description");
    return;
  }

  setError("");
  setLoading(true);

  try {
    await $host.post("/album", {
      name: name.value,
      description: description.value,
    });

    router.push("/albums");
  } catch (e) {
    console.log(e);
  } finally {
    setLoading(false);
  }
};

  return (
    <MainLayout>
      <div className="create-album-page">

        <div className="create-album-card">

          <div className="create-album-header">
            <span className="create-album-label">
              YOUR MUSIC SPACE
            </span>

            <h1>Create Album</h1>

            <p>
              Create a new collection for your favorite tracks
            </p>
          </div>

          <div className="create-album-form">

            <div className="album-field">
              <TextField
                {...name}
                fullWidth
                label="Album Name"
                placeholder="Enter album name..."
                error={error === "name" || error === "2error"}
                helperText={
                  error === "name" || error === "2error"
                    ? "Album name is required"
                    : ""
                }
              />
            </div>

            <div className="album-field">
              <TextField
                {...description}
                fullWidth
                multiline
                rows={4}
                label="Description"
                placeholder="Describe your album..."
                error={
                  error === "description" || error === "2error"
                }
                helperText={
                  error === "description" || error === "2error"
                    ? "Description is required"
                    : ""
                }
              />
            </div>

            <Button
              fullWidth
              onClick={createAlbumHandler}
              className="create-album-submit"
            >
              {Loading ? 'Loading...' : 'Create Album'}
            </Button>

          </div>
        </div>

      </div>
    </MainLayout>
  );
};

export default Page;
