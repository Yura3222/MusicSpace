
"use client";

import FileUpload from "@/components/FileUpload";
import StepWrapper from "@/components/StepWrapper";
import { useInput } from "@/hooks/useInput";
import MainLayout from "@/layouts/MainLayout";
import { Box, Button, Grid, TextField } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import "../../styles/createTrack.css"

export default function Create() {
  const router = useRouter();

  const [activeStep, setActiveStep] = useState(0);
  const [picture, setPicture] = useState(null);
  const [audio, setAudio] = useState(null);

  const name = useInput("");
  const artist = useInput("");
  const text = useInput("");

  const next = () => {
    if (activeStep !== 2) {
      setActiveStep((prev) => prev + 1);
    } else {
      const formData = new FormData();

      formData.append("name", name.value);
      formData.append("text", text.value);
      formData.append("artist", artist.value);

      if (picture && audio) {
        formData.append("picture", picture);
        formData.append("audio", audio);
      }

      axios
        .post("http://localhost:5000/tracks", formData)
        .then(() => router.push("/tracks"))
        .catch((e) => console.log(e));
    }
  };

  const back = () => {
    setActiveStep((prev) => prev - 1);
  };

  return (
    <MainLayout>
      <div className="create-page">

        <StepWrapper activeStep={activeStep}>
          {activeStep === 0 && (
            <Grid container className="track-form">
              <TextField
                {...name}
                label="Track Name"
                fullWidth
              />

              <TextField
                {...artist}
                label="Author Name"
                fullWidth
              />

              <TextField
                {...text}
                label="Track Text"
                multiline
                rows={4}
                fullWidth
              />
            </Grid>
          )}

          {activeStep === 1 && (
            <FileUpload setFile={setPicture} accept="image/*">
              <Button className="upload-button">
                Upload Image
              </Button>
            </FileUpload>
          )}

          {activeStep === 2 && (
            <FileUpload setFile={setAudio} accept="audio/*">
              <Button className="upload-button">
                Upload Audio
              </Button>
            </FileUpload>
          )}
        </StepWrapper>

        <Box className="create-navigation">
  <Button
    disabled={activeStep === 0}
    onClick={back}
    className="navigation-button"
  >
    Back
  </Button>

  <Button onClick={next} className="navigation-button next-button">
    {activeStep === 2 ? "Create Track" : "Next"}
  </Button>
</Box>

      </div>
    </MainLayout>
  );
}
