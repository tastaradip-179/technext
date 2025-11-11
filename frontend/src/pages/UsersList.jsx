import React, { useEffect, useState } from "react";
import API from "../api/apiClient";
import { Link } from "react-router-dom";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name");
  const [order, setOrder] = useState("asc");
  const [pageSize, setPageSize] = useState(5);
  const [page, setPage] = useState(1);

  const loadUsers = async () => {
    const res = await API.get(`/users`, {
      params: { q: query, sort_by: sort, order, page, page_size: pageSize },
    });
    setUsers(res.data.data);
  };

  useEffect(() => {
    loadUsers();
  }, [query, sort, order, pageSize, page]);

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">All Users</h5>
            <div className="d-flex">
              <input
                type="text"
                className="form-control form-control-sm me-2"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ width: "200px" }}
              />
              <select
                className="form-select form-select-sm"
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value)}
              >
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="all">All</option>
              </select>
            </div>
          </div>

          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th
                  onClick={() =>
                    setOrder(order === "asc" ? "desc" : "asc")
                  }
                  style={{ cursor: "pointer" }}
                >
                  Name{" "}
                  <i
                    className={`fa fa-sort-${order === "asc" ? "up" : "down"}`}
                  ></i>
                </th>
                <th>Email</th>
                <th>Website</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <Link to={`/users/${u.id}`} className="text-decoration-none">
                      {u.name}
                    </Link>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.website || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-end">
            <button
              className="btn btn-sm btn-outline-primary me-2"
              onClick={() => setPage(Math.max(page - 1, 1))}
            >
              Prev
            </button>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
