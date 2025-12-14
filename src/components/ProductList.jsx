import Swal from 'sweetalert2'

export default function ProductList({ products, onEdit, onDelete }) {
  function confirmDelete(id) {
    Swal.fire({
      title: '¿Eliminar producto?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar'
    }).then(r => r.isConfirmed && onDelete(id))
  }

  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-200">
        <tr><th>Nombre</th><th>Precio</th><th>Categoría</th><th>Acciones</th></tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id} className="border-t text-center">
            <td>{p.nombre}</td>
            <td>${p.precio}</td>
            <td>{p.categoria}</td>
            <td className="space-x-2">
              <button className="bg-yellow-500 text-white px-2 py-1" onClick={() => onEdit(p)}>Editar</button>
              <button className="bg-red-600 text-white px-2 py-1" onClick={() => confirmDelete(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}