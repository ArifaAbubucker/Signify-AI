const BASE_URL = "http://localhost:3000/api";

export const fetcher = async (endpoint: string) => {
  const res = await fetch(`${BASE_URL}/${endpoint}`);
  return res.json();
};

export const postData = async (endpoint: string, data: any) => {
  const res = await fetch(`${BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};