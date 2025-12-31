import { useEffect, useState } from "react";
import {
  getUsersApi,
  deleteUserApi,
} from "../../api/user.api";
import Navbar from "../../components/Navbar";
import Pagination from "../../components/Pagination";
import useAuthStore from "../../store/auth.store";
import {
  showSuccess,
  showError,
  showWarning,
} from "../../utils/toast";
import "./UsersList.css";

export default function UsersList() {
  const { user } = useAuthStore();

  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsersApi(page, 10, search);
      setUsers(res.data.users);
      setTotalPages(res.data.pagination.totalPages);
    } catch {
      showError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  const handleDelete = async (id) => {
    if (user?.role !== "admin") {
      showWarning("Only admin can delete users");
      return;
    }

    const ok = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!ok) return;

    try {
      await deleteUserApi(id);
      showSuccess("User deleted successfully");
      fetchUsers();
    } catch {
      showError("Failed to delete user");
    }
  };

  return (
    <>
      <Navbar />

      <div className="users-page">
        <h2 className="users-title">
          Users Dashboard
        </h2>

        <input
          type="text"
          placeholder="Search by name or email"
          className="users-search"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />

        {loading ? (
          <p className="users-loading">
            Loading users...
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td
                      colSpan="3"
                      className="no-data"
                    >
                      No users found
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u.id}>
                      <td className="user-cell">
                        <img
                          src={
                            u.profileImage
                              ? `${import.meta.env.VITE_API_BASE_URL}${u.profileImage}`
                              : "https://via.placeholder.com/36"
                          }
                          alt={u.name}
                          className="user-avatar"
                        />
                        <span>{u.name}</span>
                      </td>

                      <td>{u.email}</td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(u.id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </>
  );
}
