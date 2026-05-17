import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ingredientApi, recipeApi } from "../api/recipeApi";
import IngredientFormModal from "../components/IngredientFormModal";
import ConfirmDialog from "../components/ConfirmDialog";

export default function RecipeDetailPage() {
  const { recipeId } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ingredientFormOpen, setIngredientFormOpen] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState(null);
  const [deleteIngredient, setDeleteIngredient] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await recipeApi.get(recipeId);
      setRecipe(data);
      setIngredients(data.ingredients || []);
    } catch (error) {
      setRecipe(null);
      setIngredients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [recipeId]);

  const submitIngredient = async (payload) => {
    if (payload.id) await ingredientApi.update(payload);
    else await ingredientApi.create(payload);

    setIngredientFormOpen(false);
    setSelectedIngredient(null);
    await load();
  };

  const confirmDelete = async () => {
    await ingredientApi.remove(deleteIngredient.id);
    setDeleteIngredient(null);
    await load();
  };

  if (loading) return <p>Loading...</p>;
  if (!recipe) {
    return (
      <div className="stack">
        <p>Recipe not found.</p>
        <Link className="btn btn--secondary" to="/">Back</Link>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>{recipe.name}</h1>
          <p>{recipe.description || "No description"}</p>
        </div>
        <div className="row">
          <button className="btn btn--secondary" onClick={() => navigate("/")}>Back</button>
          <button
            className="btn"
            onClick={() => {
              setSelectedIngredient(null);
              setIngredientFormOpen(true);
            }}
          >
            Add ingredient
          </button>
        </div>
      </div>

      <section className="panel">
        <h2>Instructions</h2>
        <p>{recipe.instructions}</p>
        <p><strong>Preparation time:</strong> {recipe.preparationTime} min</p>
      </section>

      <section className="panel">
        <h2>Ingredients</h2>
        <div className="stack">
          {ingredients.map((ingredient) => (
            <div className="ingredient-item" key={ingredient.id}>
              <div>
                <strong>{ingredient.name}</strong>
                <div>{ingredient.quantity} {ingredient.unit}</div>
              </div>
              <div className="row">
                <button className="btn btn--secondary" onClick={() => {
                  setSelectedIngredient(ingredient);
                  setIngredientFormOpen(true);
                }}>Edit</button>
                <button className="btn btn--danger" onClick={() => setDeleteIngredient(ingredient)}>Delete</button>
              </div>
            </div>
          ))}
          {!ingredients.length && <p>No ingredients yet.</p>}
        </div>
      </section>

      <IngredientFormModal
        open={ingredientFormOpen}
        initialValue={selectedIngredient}
        recipeId={recipe.id}
        onSubmit={submitIngredient}
        onClose={() => {
          setIngredientFormOpen(false);
          setSelectedIngredient(null);
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteIngredient)}
        title="Delete ingredient"
        message={`Delete "${deleteIngredient?.name}"?`}
        onConfirm={confirmDelete}
        onClose={() => setDeleteIngredient(null)}
      />
    </div>
  );
}
