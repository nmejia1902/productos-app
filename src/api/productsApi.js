const API_URL = 'https://674c84c054e1fca9290cd05f.mockapi.io/api/productos'

export async function getProducts() {
  const res = await fetch(API_URL)
  return res.json()
}

export async function createProduct(product) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
  return res.json()
}

export async function updateProduct(id, product) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })
  return res.json()
}

export async function deleteProduct(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
}