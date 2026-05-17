import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { recipeApi } from "../api/recipeApi";
import RecipeCard from "../components/RecipeCard";
import RecipeFormModal from "../components/RecipeFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

export default function RecipeListPage() {
  const navigate = useNavigate();
  const [recipeList, setRecipeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [deleteRecipe, setDeleteRecipe] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await recipeApi.list();
      setRecipeList(data.recipeList || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const visibleList = useMemo(() => {
    const filtered = recipeList.filter((recipe) =>
      `${recipe.name} ${recipe.description || ""}`.toLowerCase().includes(search.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "preparationTime") return (a.preparationTime || 0) - (b.preparationTime || 0);
      return (a.name || "").localeCompare(b.name || "");
    });

    return sorted;
  }, [recipeList, search, sortBy]);

  const openCreate = () => {
    setSelectedRecipe(null);
    setIsFormOpen(true);
  };

  const openEdit = (recipe) => {
    setSelectedRecipe(recipe);
    setIsFormOpen(true);
  };

  const submitRecipe = async (payload) => {
    if (payload.id) await recipeApi.update(payload);
    else await recipeApi.create(payload);

    setIsFormOpen(false);
    setSelectedRecipe(null);
    await load();
  };

  const confirmDelete = async () => {
    await recipeApi.remove(deleteRecipe.id);
    setDeleteRecipe(null);
    await load();
  };

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>Recipes</h1>
          <p>Browse and manage recipes.</p>
        </div>
        <button className="btn" onClick={openCreate}>Add recipe</button>
      </div>

      <div className="toolbar">
        <input
          className="search"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by name</option>
          <option value="preparationTime">Sort by preparation time</option>
        </select>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid">
          {visibleList.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onOpen={() => navigate(`/recipe/${recipe.id}`)}
              onEdit={() => openEdit(recipe)}
              onDelete={() => setDeleteRecipe(recipe)}
            />
          ))}
          {!visibleList.length && <p>No recipes found.</p>}
        </div>
      )}

      <RecipeFormModal
        open={isFormOpen}
        initialValue={selectedRecipe}
        onSubmit={submitRecipe}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedRecipe(null);
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteRecipe)}
        title="Delete recipe"
        message={`Delete "${deleteRecipe?.name}"?`}
        onConfirm={confirmDelete}
        onClose={() => setDeleteRecipe(null)}
      />
    </div>
  );
}
