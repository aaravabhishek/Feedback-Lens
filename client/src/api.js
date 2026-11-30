// async function request(url, options) {
//   const res = await fetch(url, options);
//   if (res.status === 204) return null;
//   const data = await res.json().catch(() => ({}));
//   if (!res.ok) throw new Error(data.error || "Something went wrong.");
//   return data;
// }

// export const analyzeText = (text) =>
//   request("/api/analyze", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ text }),
//   });

// export const getHistory = () => request("/api/history");
// export const removeAnalysis = (id) => request(`/api/history/${id}`, { method: "DELETE" });

const API_BASE_URL = "https://feedback-lens-api.onrender.com";
// const API_BASE_URL = import.meta.env.VITE_API_URL || "";

async function request(url, options) {
  const res = await fetch(`${API_BASE_URL}${url}`, options);
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export const analyzeText = (text) =>
  request("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

export const getHistory = () => request("/api/history");
export const removeAnalysis = (id) =>
  request(`/api/history/${id}`, { method: "DELETE" });