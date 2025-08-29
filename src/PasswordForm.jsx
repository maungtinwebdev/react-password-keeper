
import React, { useState, useEffect } from 'react';
import { encryptPassword } from './encryption';

function PasswordForm({ onSave, editingEntry, onCancel }) {
  const [site, setSite] = useState(editingEntry ? editingEntry.site : '');
  const [username, setUsername] = useState(editingEntry ? editingEntry.username : '');
  const [password, setPassword] = useState(editingEntry ? editingEntry.password : '');

  useEffect(() => {
    if (editingEntry) {
      setSite(editingEntry.site);
      setUsername(editingEntry.username);
      setPassword(editingEntry.password);
    }
  }, [editingEntry]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!site || !username || !password) return;
  const encryptedPassword = encryptPassword(password);
    onSave({ site, username, password: encryptedPassword, id: editingEntry ? editingEntry.id : Date.now() });
    setSite('');
    setUsername('');
    setPassword('');
  };

  return (
    <form className="password-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Site"
        value={site}
        onChange={e => setSite(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <button type="submit">{editingEntry ? 'Update' : 'Add'}</button>
      {editingEntry && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

export default PasswordForm;
