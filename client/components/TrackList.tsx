import { ITrack } from "@/types/track";
import { Box, Grid, TextField } from "@mui/material";
import TrackItem from "./TrackItem";
import { useState } from "react";
import { useActions } from "@/hooks/useActions";

interface TrackLIstProps {
  tracks: ITrack[];
}

const TrackList: React.FC<TrackLIstProps> = ({ tracks }) => {
const {searchTracks} = useActions()
const [query, setQuery] = useState<string>('')
 const [timer, setTimer] = useState<NodeJS.Timeout | null>(null)

    const search = async (e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value)
      if(timer) {
        clearTimeout(timer)
      }
     const newTimer = setTimeout(() => {
    searchTracks(e.target.value);
  }, 500);

  setTimer(newTimer);
  }
   return (
    
        <Grid container sx={{flexDirection: 'column'}}>
            <TextField
                          className="music-input"
                          fullWidth
                          value={query}
                          onChange={search}
                      />
            <Box sx={{padding: '2px'}}>
                {tracks.map(track =>
                    <TrackItem
                        key={track._id}
                        track={track}
                        query={query}
                    />
                )}
            </Box>
        </Grid>
    );
};

export default TrackList;
