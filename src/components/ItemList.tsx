import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ItemCard from "./ItemCard";
import type { Item } from "../types/item";

interface Props {
  items: Item[];
  favourites: number[];
  onToggleFavourite: (id: number) => void;
}

const ItemList: React.FC<Props> = ({ items, favourites, onToggleFavourite }) => {
  if (items.length === 0) {
    return <Typography align="center" sx={{ mt: 4 }}>No results found.</Typography>;
  }

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
        },
        alignItems: "stretch",
      }}
    >
      {items.map((item) => (
        <Box key={item.id} sx={{ display: "flex" }}>
          <ItemCard
            item={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={onToggleFavourite}
          />
        </Box>
      ))}
    </Box>
  );
};

export default ItemList;
