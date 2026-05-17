const API_BASE = "http://localhost:3000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(data?.error || "Request failed");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const recipeApi = {
  list: () => request("/recipe/list"),
  get: (id) => request(`/recipe/get?id=${encodeURIComponent(id)}`),
  create: (payload) =>
    request("/recipe/create", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (payload) =>
    request("/recipe/update", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    request("/recipe/remove", {
      method: "POST",
      body: JSON.stringify({ id }),
    }),
};

export const ingredientApi = {
  listByRecipeId: (recipeId) =>
    request(`/ingredient/listByRecipeId?recipeId=${encodeURIComponent(recipeId)}`),
  create: (payload) =>
    request("/ingredient/create", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (payload) =>
    request("/ingredient/update", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    request("/ingredient/remove", {
      method: "POST",
      body: JSON.stringify({ id }),
    }),
};
