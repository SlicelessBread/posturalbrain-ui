const API_KEY = "sk-test-1234567890abcdef";

export async function fetchUser(id) {
  const res = await fetch("https://api.example.com/users/" + id, {
    headers: { Authorization: "Bearer " + API_KEY },
  });
  return res.json();
}
