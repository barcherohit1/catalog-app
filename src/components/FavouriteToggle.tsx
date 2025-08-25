import React from "react";
import IconButton from "@mui/material/IconButton";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";

interface Props {
  isFavourite: boolean;
  toggle: () => void;
}

const FavouriteToggle: React.FC<Props> = ({ isFavourite, toggle }) => (
  <IconButton onClick={toggle} color="primary" aria-label="toggle favourite">
    {isFavourite ? <StarIcon /> : <StarBorderIcon />}
  </IconButton>
);

export default FavouriteToggle;
