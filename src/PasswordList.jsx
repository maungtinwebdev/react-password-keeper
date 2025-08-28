import React from 'react';

function PasswordList({ entries, onEdit, onDelete }) {
  if (entries.length === 0) {
    return <p>No passwords saved.</p>;
  }
  return (
    <div className="entries-list">
      <table>
        <thead>
          <tr>
            <th>Site</th>
            <th>Username</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(entry => (
            <tr key={entry.id}>
              <td>{entry.site}</td>
              <td>{entry.username}</td>
              <td>{entry.password}</td>
              <td>
                <button onClick={() => onEdit(entry)}>Edit</button>
                <button onClick={() => onDelete(entry.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PasswordList;
