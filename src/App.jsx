
import React, { useState, useEffect } from 'react';
import PasswordForm from './PasswordForm';
import PasswordList from './PasswordList';
import { encryptPassword, decryptPassword } from './encryption';


function App() {
  const PASSWORD_KEY = import.meta.env.VITE_PASSWORD_KEY || 'passwordEntries';
  const [entries, setEntries] = useState([]);
  const [editingEntry, setEditingEntry] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(PASSWORD_KEY);
    if (saved) setEntries(JSON.parse(saved));
  }, [PASSWORD_KEY]);

  useEffect(() => {
    localStorage.setItem(PASSWORD_KEY, JSON.stringify(entries));
  }, [entries, PASSWORD_KEY]);

  const handleSave = (entry) => {
    const encryptedEntry = {
      ...entry,
      password: encryptPassword(entry.password)
    };
    if (editingEntry) {
      setEntries(entries.map(e => (e.id === entry.id ? encryptedEntry : e)));
      setEditingEntry(null);
    } else {
      setEntries([...entries, encryptedEntry]);
    }
  };

  const handleEdit = (entry) => {
    setEditingEntry(entry);
  };

  const handleDelete = (id) => {
    setEntries(entries.filter(e => e.id !== id));
    if (editingEntry && editingEntry.id === id) setEditingEntry(null);
  };

  const handleCancel = () => {
    setEditingEntry(null);
  };

  return (
    <div className="container">
      <h1>Password Keeper</h1>
      <PasswordForm onSave={handleSave} editingEntry={editingEntry && {
        ...editingEntry,
        password: decryptPassword(editingEntry.password)
      }} onCancel={handleCancel} />
      <PasswordList
        entries={entries.map(e => ({
          ...e,
          password: decryptPassword(e.password)
        }))}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <p className="note">Passwords are stored in your browser and are not encrypted. Do not use real passwords.</p>
    </div>
  );
}

export default App;
