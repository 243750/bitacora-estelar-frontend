const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || "http://localhost:5000";

async function handle(response) {
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Error ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}

export async function getApod(date) {
  const url = new URL(`${GATEWAY_URL}/api/apod`);
  if (date) url.searchParams.set("date", date);
  const res = await fetch(url.toString());
  return handle(res);
}

export async function getRandomApod(count = 6) {
  const res = await fetch(`${GATEWAY_URL}/api/apod/random?count=${count}`);
  return handle(res);
}

export async function getFavorites() {
  const res = await fetch(`${GATEWAY_URL}/api/favorites`);
  return handle(res);
}

export async function addFavorite(payload) {
  const res = await fetch(`${GATEWAY_URL}/api/favorites`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handle(res);
}

export async function deleteFavorite(id) {
  const res = await fetch(`${GATEWAY_URL}/api/favorites/${id}`, {
    method: "DELETE",
  });
  return handle(res);
}
