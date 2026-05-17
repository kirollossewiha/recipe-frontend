const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const {
    method = "GET",
    headers = {},
    body,
    ...rest
  } = options;

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...headers,
    },
    ...(body !== undefined && method !== "GET" ? { body: JSON.stringify(body) } : {}),
    ...rest,
  });

  const contentType = response.headers.get("content-type") || "";
  let data = null;

  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = text ? { message: text } : null;
  }

  if (!response.ok) {
    const error = new Error(data?.error || data?.message || "Request failed");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

function buildQuery(params = {}) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const recipeApi = {
  list: () => request("/recipe/list"),
  get: (id) => request(`/recipe/get${buildQuery({ id })}`),
  create: (payload) =>
    request("/recipe/create", {
      method: "POST",
      body: payload,
    }),
  update: (payload) =>
    request("/recipe/update", {
      method: "POST",
      body: payload,
    }),
  remove: (id) =>
    request("/recipe/remove", {
      method: "POST",
      body: { id },
    }),
};

export const ingredientApi = {
  listByRecipeId: (recipeId) =>
    request(`/ingredient/listByRecipeId${buildQuery({ recipeId })}`),
  get: (id) => request(`/ingredient/get${buildQuery({ id })}`),
  create: (payload) =>
    request("/ingredient/create", {
      method: "POST",
      body: payload,
    }),
  update: (payload) =>
    request("/ingredient/update", {
      method: "POST",
      body: payload,
    }),
  remove: (id) =>
    request("/ingredient/remove", {
      method: "POST",
      body: { id },
    }),
};
