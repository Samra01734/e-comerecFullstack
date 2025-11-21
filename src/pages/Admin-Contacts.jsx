import React, { useEffect, useState } from "react";
import "./Admin.css";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);

  // Get all contacts
  const getAllContacts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("No token! Login as admin first.");
        setLoading(false);
        return;
      }

      const res = await fetch("http://localhost:5000/api/admin/contacts", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // FIXED: Backticks + Bearer
        },
      });

      if (!res.ok) {
        const error = await res.json();
        alert(error.message || "Failed to fetch contacts");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setContacts(data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  // Delete a contact message
  const deleteContact = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this message?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/admin/contacts/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // FIXED: Backticks + URL template
        },
      });

      if (res.ok) {
        setContacts(contacts.filter((c) => c._id !== id));
        alert("Message deleted successfully!");
      } else {
        const error = await res.json();
        alert(error.message || "Failed to delete");
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
      alert("Delete failed!");
    }
  };

  useEffect(() => {
    getAllContacts();
  }, []);

  return (
    <div className="admin-page">
      <h2>Contact Messages ({contacts.length})</h2>

      {loading ? (
        <p>Loading contacts...</p>
      ) : contacts.length > 0 ? (
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact._id}>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>
                  {contact.message.length > 40
                    ? contact.message.slice(0, 40) + "..."
                    : contact.message}
                </td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => setSelectedContact(contact)}
                  >
                    View
                  </button>{" "}
                  <button
                    className="delete-btn"
                    onClick={() => deleteContact(contact._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No contact messages found.</p>
      )}

      {/* Popup Modal for Full Message */}
      {selectedContact && (
        <div className="modal" onClick={() => setSelectedContact(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Message from {selectedContact.name}</h3>
            <p>
              <strong>Email:</strong> {selectedContact.email}
            </p>
            <p>
              <strong>Message:</strong>
            </p>
            <p style={{ background: "#f0f0f0", padding: "10px", borderRadius: "5px" }}>
              {selectedContact.message}
            </p>
            <button onClick={() => setSelectedContact(null)} style={{ marginTop: "10px" }}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContacts;