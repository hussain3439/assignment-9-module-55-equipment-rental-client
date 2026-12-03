const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const updateEquipmentStatus = async (id: string, status: string) => {
  const res = await fetch(`${BASE_URL}/equipments/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
};

export const deleteEquipmentAdminAction = async (id: string) => {
  const res = await fetch(`${BASE_URL}/equipments/${id}/admin`, {
    method: "DELETE",
  })
  return res.json()
}
