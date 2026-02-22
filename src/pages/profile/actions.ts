import { API_ENDPOINT } from "../../config/constants";

export type UserProfile = {
  id: number;
  name: string;
  email: string;
};

export const fetchUser = async (id: number): Promise<UserProfile> => {
  const token = localStorage.getItem("authToken") ?? "";
  const response = await fetch(`${API_ENDPOINT}/users/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error("Failed to fetch user");
  return response.json();
};

export const updateUser = async (
  id: number,
  payload: { name?: string; password?: string }
): Promise<UserProfile> => {
  const token = localStorage.getItem("authToken") ?? "";
  const response = await fetch(`${API_ENDPOINT}/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("Failed to update user");
  return response.json();
};
