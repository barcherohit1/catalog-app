import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";

interface Props {
  onSearch: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
  const [input, setInput] = useState("");

  useEffect(() => {
    const delay = setTimeout(() => {
      onSearch(input);
    }, 300);
    return () => clearTimeout(delay);
  }, [input]);

  return (
    <TextField
      label="Search by name"
      variant="outlined"
      fullWidth
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />
  );
};

export default SearchBar;
