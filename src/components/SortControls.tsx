import React from "react";
import { Button, Stack } from "@mui/material";

interface Props {
  sortField: string;
  sortOrder: "asc" | "desc";
  onSortChange: (field: string, order: "asc" | "desc") => void;
}

const SortControls: React.FC<Props> = ({ sortField, sortOrder, onSortChange }) => {
  return (
    <Stack direction="row" spacing={2}>
      {["price", "rating"].map((field) => (
        <Button
          key={field}
          variant="outlined"
          sx={{textTransform:"none"}}
          onClick={() =>
            onSortChange(
              field,
              sortField === field && sortOrder === "asc" ? "desc" : "asc"
            )
          }
        >
          Sort by {field} ({sortField === field ? sortOrder : "asc"})
        </Button>
      ))}
    </Stack>
  );
};

export default SortControls;
