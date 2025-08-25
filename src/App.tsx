"use client"
import React, { useEffect, useState } from "react";
import { Container, Typography, Stack, FormControlLabel, Switch } from "@mui/material";
import ItemList from "./components/ItemList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import SortControls from "./components/SortControls";
import Pagination from "./components/Pagination";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Item } from "./types/item";

const ITEMS_PER_PAGE = 9;

const App: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [showFavourites, setShowFavourites] = useState(false);
  const [favourites, setFavourites] = useLocalStorage<number[]>("favourites", []);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetch("/items.json")
      .then((res) => res.json())
      .then((data: Item[]) => {
        setItems(data);
        setLoading(false);
      });
  }, []);

  const toggleFavourite = (id: number) => {
    setFavourites(
      favourites.includes(id)
        ? favourites.filter((f) => f !== id)
        : [...favourites, id]
    );
  };

  let filtered = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );
  if (category !== "All") filtered = filtered.filter((i) => i.category === category);
  if (showFavourites) filtered = filtered.filter((i) => favourites.includes(i.id));

  if (sortField) {
    filtered.sort((a, b) =>
      sortOrder === "asc"
        ? a[sortField as keyof Item] > b[sortField as keyof Item]
          ? 1
          : -1
        : a[sortField as keyof Item] < b[sortField as keyof Item]
          ? 1
          : -1
    );
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  useEffect(() => {
    setPage(1);
  }, [search, category, showFavourites]);

  if (loading) return <Typography align="center" sx={{ mt: 4 }}>Loading...</Typography>;

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        📦 Product Catalog
      </Typography>

      <Stack spacing={3}>
        <SearchBar onSearch={setSearch} />

        <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
          <CategoryFilter
            categories={[...new Set(items.map((i) => i.category))]}
            selected={category}
            onChange={setCategory}
          />
          <SortControls
            sortField={sortField}
            sortOrder={sortOrder}
            onSortChange={(field, order) => {
              setSortField(field);
              setSortOrder(order);
            }}
          />
          <FormControlLabel
            control={
              <Switch
                checked={showFavourites}
                onChange={() => setShowFavourites(!showFavourites)}
              />
            }
            label="Favourites only"
          />
        </Stack>

        <ItemList items={paginated} favourites={favourites} onToggleFavourite={toggleFavourite} />

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </Stack>
    </Container>
  );
};

export default App;
