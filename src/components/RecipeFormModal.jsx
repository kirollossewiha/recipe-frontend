import React, { useEffect, useMemo, useState } from "react";
import Modal from "./Modal";

const emptyIngredient = { name: "", quantity: "", unit: "" };

export default function RecipeFormModal({ open, initialValue, onSubmit, onClose }) {
  const initial = useMemo(
    () => ({
      name: "",
      description: "",
      instructions: "",
      preparationTime: "",
      ingredients: [emptyIngredient],
      ...initialValue,
      ingredients: initialValue?.ingredients?.length ? initialValue.ingredients : [emptyIngredient],
    }),
    [initialValue]
  );

  const [form, setForm] = useState(initial);

  useEffect(() => setForm(initial), [initial]);

  const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const updateIngredient = (index, field, value) => {
    setForm((prev) => {
      const ingredients = [...prev.ingredients];
      ingredients[index] = { ...ingredients[index], [field]: value };
      return { ...prev, ingredients };
    });
  };

  const addIngredientRow = () => {
    setForm((prev) => ({ ...prev, ingredients: [...prev.ingredients, { ...emptyIngredient }] }));
  };

  const removeIngredientRow = (index) => {
    setForm((prev) => {
      const ingredients = prev.ingredients.filter((_, i) => i !== index);
      return { ...prev, ingredients: ingredients.length ? ingredients : [{ ...emptyIngredient }] };
    });
  };

  const submit = (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      preparationTime: Number(form.preparationTime),
      ingredients: form.ingredients
        .filter((i) => i.name.trim())
        .map((i) => ({
          ...i,
          quantity: Number(i.quantity),
        })),
    };

    if (initialValue?.id) payload.id = initialValue.id;
    onSubmit(payload);
  };

  return (
    <Modal
      open={open}
      title={initialValue?.id ? "Edit recipe" : "Create recipe"}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn--secondary" type="button" onClick={onClose}>Cancel</button>
          <button className="btn" type="submit" form="recipe-form">Save</button>
        </>
      }
    >
      <form id="recipe-form" onSubmit={submit} className="form">
        <label>
          Name
          <input value={form.name} onChange={(e) => updateField("name", e.target.value)} required />
        </label>
        <label>
          Description
          <textarea value={form.description} onChange={(e) => updateField("description", e.target.value)} />
        </label>
        <label>
          Instructions
          <textarea value={form.instructions} onChange={(e) => updateField("instructions", e.target.value)} required />
        </label>
        <label>
          Preparation time (min)
          <input type="number" min="0" value={form.preparationTime} onChange={(e) => updateField("preparationTime", e.target.value)} required />
        </label>

        <div className="form__section">
          <div className="form__section-head">
            <h4>Ingredients</h4>
            <button className="btn btn--secondary" type="button" onClick={addIngredientRow}>Add ingredient</button>
          </div>

          {form.ingredients.map((ingredient, index) => (
            <div className="ingredient-row" key={index}>
              <input
                placeholder="Name"
                value={ingredient.name}
                onChange={(e) => updateIngredient(index, "name", e.target.value)}
              />
              <input
                type="number"
                placeholder="Qty"
                value={ingredient.quantity}
                onChange={(e) => updateIngredient(index, "quantity", e.target.value)}
              />
              <input
                placeholder="Unit"
                value={ingredient.unit}
                onChange={(e) => updateIngredient(index, "unit", e.target.value)}
              />
              <button className="btn btn--ghost" type="button" onClick={() => removeIngredientRow(index)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      </form>
    </Modal>
  );
}
