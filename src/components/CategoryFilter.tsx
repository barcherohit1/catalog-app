import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

interface Props {
  categories: string[];
  selected: string;
  onChange: (cat: string) => void;
}

const CategoryFilter: React.FC<Props> = ({ categories, selected, onChange }) => {
  return (
    <FormControl sx={{ minWidth: 160 }}>
      <InputLabel>Category</InputLabel>
      <Select value={selected} label="Category" onChange={(e) => onChange(e.target.value)}>
        <MenuItem value="All">All</MenuItem>
        {categories.map((c) => (
          <MenuItem key={c} value={c}>
            {c}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CategoryFilter;
