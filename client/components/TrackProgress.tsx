import { FC } from "react";

interface TrackProgressProps {
  left: number;
  right: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const TrackProgress: FC<TrackProgressProps> = ({
  left,
  right,
  onChange,
}) => {
  return (
    <div className="track-progress">
      <input
        className="track-range"
        type="range"
        min={0}
        max={right || 1}
        value={left}
        onChange={onChange}
        style={{
          background: `linear-gradient(to right, #a78bfa ${
            right ? (left / right) * 100 : 0
          }%, #38334b ${right ? (left / right) * 100 : 0}%)`,
        }}
      />

      <div className="track-time">
        {Math.floor(left / 60)}:
        {String(Math.floor(left % 60)).padStart(2, "0")}
        {" / "}
        {Math.floor(right / 60)}:
        {String(Math.floor(right % 60)).padStart(2, "0")}
      </div>
    </div>
  );
};

export default TrackProgress;