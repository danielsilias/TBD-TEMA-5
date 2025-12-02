import React, { useState, useEffect } from "react";

const Gallery = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState({ name: "", email: "" });
  const [editando, setEditando] = useState(null);

  const API_URL = "http://localhost:3000/users";

  // 🔹 Cargar datos
  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
    }
  };

  // 🔹 Agregar nuevo usuario
  const agregarUsuario = async () => {
    if (!nuevoUsuario.name || !nuevoUsuario.email)
      return alert("Completa todos los campos");
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUsuario),
      });
      setNuevoUsuario({ name: "", email: "" });
      cargarUsuarios();
    } catch (error) {
      console.error("Error al agregar usuario:", error);
    }
  };

  // 🔹 Eliminar usuario
  const eliminarUsuario = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      cargarUsuarios();
    } catch (error) {
      console.error("Error al eliminar usuario:", error);
    }
  };

  // 🔹 Guardar cambios al editar
  const guardarEdicion = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editando),
      });
      setEditando(null);
      cargarUsuarios();
    } catch (error) {
      console.error("Error al actualizar usuario:", error);
    }
  };

  // 🔹 Estilos de botones
  const botonEstilo = (color) => ({
    background: "transparent",
    border: `1px solid ${color}`,
    color,
    padding: "6px 12px",
    borderRadius: "8px",
    margin: "0 6px",
    cursor: "pointer",
    transition: "all 0.28s ease",
    fontWeight: "700",
    boxShadow: `0 6px 20px ${color}33`,
  });

  return (
    <div
      style={{
        padding: "30px",
        color: "#fff",
        background: "linear-gradient(135deg,#2b0036 0%, #12021a 100%)",
        borderRadius: "18px",
        boxShadow: "0 10px 40px rgba(75,0,130,0.22)",
        maxWidth: "1000px",
        margin: "40px auto",
        textAlign: "center",
        backdropFilter: "blur(10px)",
      }}
    >
      <h2
        style={{
          fontSize: "2rem",
          color: "#ffb86b",
          textShadow: "0 6px 18px rgba(255,184,107,0.12)",
          marginBottom: "20px",
        }}
      >
        Usuarios
      </h2>

      {/* Formulario para agregar usuario */}
      <div style={{ marginBottom: "25px" }}>
        <input
          type="text"
          placeholder="Nombre"
          value={nuevoUsuario.name}
          onChange={(e) =>
            setNuevoUsuario({ ...nuevoUsuario, name: e.target.value })
          }
          style={{
            padding: "10px",
            marginRight: "10px",
            border: "1px solid #00e1ff",
            borderRadius: "6px",
            background: "transparent",
            color: "#fff",
            outline: "none",
          }}
        />
        <input
          type="email"
          placeholder="Email"
          value={nuevoUsuario.email}
          onChange={(e) =>
            setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })
          }
          style={{
            padding: "10px",
            marginRight: "10px",
            border: "1px solid #00e1ff",
            borderRadius: "6px",
            background: "transparent",
            color: "#fff",
            outline: "none",
          }}
        />
        <button
          onClick={agregarUsuario}
          style={{
            ...botonEstilo("#00ff88"),
            textShadow: "0 0 8px #00ff88",
          }}
        >
          Agregar
        </button>
      </div>

      {/* Tabla de usuarios */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "transparent",
          boxShadow: "0 6px 30px rgba(18,2,26,0.35)",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <thead
          style={{
            background: "linear-gradient(90deg,#4B0082 0%, #FFB86B 100%)",
            color: "#fff",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
        >
          <tr>
            <th style={{ padding: "12px", borderBottom: "1px solid #00e1ff" }}>ID</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #00e1ff" }}>Nombre</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #00e1ff" }}>Email</th>
            <th style={{ padding: "12px", borderBottom: "1px solid #00e1ff" }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((user, index) => {
            const stripeBg =
              index % 2 === 0
                ? "linear-gradient(90deg, rgba(75,0,130,0.06), rgba(255,184,107,0.03))"
                : "linear-gradient(90deg, rgba(255,107,149,0.04), rgba(75,0,130,0.02))";
            return (
              <tr
                key={user.id}
                style={{
                  textAlign: "center",
                  color: "#fff",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  background: stripeBg,
                  transition: "transform 0.22s ease, box-shadow 0.22s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(75,0,130,0.14)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
              <td style={{ padding: "10px" }}>{user.id}</td>

              <td style={{ padding: "10px" }}>
                {editando?.id === user.id ? (
                  <input
                    value={editando.name}
                    onChange={(e) =>
                      setEditando({ ...editando, name: e.target.value })
                    }
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,184,107,0.35)",
                      color: "#fff",
                      padding: "5px",
                      borderRadius: "5px",
                    }}
                  />
                ) : (
                  user.name
                )}
              </td>

              <td style={{ padding: "10px" }}>
                {editando?.id === user.id ? (
                  <input
                    value={editando.email}
                    onChange={(e) =>
                      setEditando({ ...editando, email: e.target.value })
                    }
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,184,107,0.35)",
                      color: "#fff",
                      padding: "5px",
                      borderRadius: "5px",
                    }}
                  />
                ) : (
                  user.email
                )}
              </td>

              <td style={{ padding: "10px" }}>
                {editando?.id === user.id ? (
                  <>
                    <button
                      onClick={() => guardarEdicion(user.id)}
                      style={botonEstilo("#FFB86B")}
                    >
                      Guardar
                    </button>
                    <button
                      onClick={() => setEditando(null)}
                      style={botonEstilo("#FF6B95")}
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setEditando(user)}
                      style={botonEstilo("#4B0082")}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => eliminarUsuario(user.id)}
                      style={botonEstilo("#FF6B95")}
                    >
                      Eliminar
                    </button>
                  </>
                )}
              </td>
            </tr>
          );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Gallery;