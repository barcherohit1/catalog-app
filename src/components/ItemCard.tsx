import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import FavouriteToggle from "./FavouriteToggle";
import type { Item } from "../types/item";

interface Props {
  item: Item;
  isFavourite: boolean;
  onToggleFavourite: (id: number) => void;
}

const ItemCard: React.FC<Props> = ({ item, isFavourite, onToggleFavourite }) => {
  return (
    <Card
      variant="outlined"
      sx={{
        p: 2,
        height: 150,
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        overflow: "hidden",
        boxShadow: 1,
        borderRadius: 2,
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": { boxShadow: 3, transform: "translateY(-2px)" },
      }}
    >
      <CardContent sx={{ p: 0, pr: 2, flexGrow: 1, "&:last-child": { pb: 0 } }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1, gap: 1 }}>
          <Typography
            variant="h6"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {item.name}
          </Typography>
          <FavouriteToggle isFavourite={isFavourite} toggle={() => onToggleFavourite(item.id)} />
        </Stack>
        <Typography variant="body2" color="text.secondary" >
          Category: {item.category}
        </Typography>
        <Typography variant="body2">Price: ${item.price.toFixed(2)}</Typography>
        <Typography variant="body2">Rating: ⭐ {item.rating}</Typography>
      </CardContent>
      
    </Card>
  );
};

export default ItemCard;
