import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchUsers, deleteUser } from "../store/usersSlice";
import { useNavigate } from "react-router-dom";

export const UserList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items: users, loading } = useAppSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h1>User List</h1>
      <button onClick={() => navigate("/create")}>+ Create New User</button>
      <table style={{ width: "100%", marginTop: 10, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Active</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isActive ? "Yes" : "No"}</td>
              <td style={{ display: "flex", gap: "5px" }}>
                <button onClick={() => navigate(`/details/${user.id}`)}>View</button>
                <button onClick={() => navigate(`/edit/${user.id}`)}>Edit</button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete ${user.name}?`)) dispatch(deleteUser(user.id));
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
