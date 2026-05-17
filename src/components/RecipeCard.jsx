import React from "react";

export default function RecipeCard({ recipe, onOpen, onEdit, onDelete }) {
  return (
    <article className="card">
      <div className="card__content" onClick={onOpen} role="presentation">
        <h3>{recipe.name}</h3>
        <p>{recipe.description || "No description"}</p>
        <small>Preparation time: {recipe.preparationTime} min</small>
      </div>
      <div className="card__actions">
        <button className="btn btn--secondary" onClick={onEdit}>Edit</button>
        <button className="btn btn--danger" onClick={onDelete}>Delete</button>
      </div>
    </article>
  );
}
