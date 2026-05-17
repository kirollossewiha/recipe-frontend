import React, { useEffect, useState } from "react";
import Modal from "./Modal";

export default function IngredientFormModal({ open, initialValue, recipeId, onSubmit, onClose }) {
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    unit: "",
  });

  useEffect(() => {
    setForm({
      name: initialValue?.name || "",
      quantity: initialValue?.quantity ?? "",
      unit: initialValue?.unit || "",
    });
  }, [initialValue, open]);

  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      ...(initialValue?.id ? { id: initialValue.id } : {}),
      recipeId,
      name: form.name,
      quantity: Number(form.quantity),
      unit: form.unit,
    });
  };

  return (
    <Modal
      open={open}
      title={initialValue?.id ? "Edit ingredient" : "Add ingredient"}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn--secondary" type="button" onClick={onClose}>Cancel</button>
          <button className="btn" type="submit" form="ingredient-form">Save</button>
        </>
      }
    >
      <form id="ingredient-form" onSubmit={submit} className="form">
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
        </label>
        <label>
          Quantity
          <input type="number" min="0" value={form.quantity} onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))} required />
        </label>
        <label>
          Unit
          <input value={form.unit} onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))} required />
        </label>
      </form>
    </Modal>
  );
}
