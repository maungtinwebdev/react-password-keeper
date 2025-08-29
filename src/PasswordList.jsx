


import { decryptPassword } from './encryption';
import React, { useState } from 'react';
const ENV_SALT_KEY = import.meta.env.VITE_PASSWORD_SECRET || 'default_secret_key';


function PasswordList({ entries, onEdit, onDelete }) {
  const [viewId, setViewId] = useState(null);
  const [error, setError] = useState('');
  const [saltKey, setSaltKey] = useState(ENV_SALT_KEY);

  const handleView = (id, encrypted) => {
    setError('');
    if (!saltKey) {
      setError('Salt key is required.');
      return;
    }
    try {
      const decrypted = decryptPassword(encrypted, saltKey);
      if (!decrypted) throw new Error('Invalid salt key');
      setViewId(id);
      setError('');
    } catch {
      setError('Invalid salt key.');
    }
  };


  if (entries.length === 0) {
    return <p>No passwords saved.</p>;
  }


  return (
    <div className="entries-list" style={{ width: '100%', overflowX: 'auto' }}>
      <div style={{ marginBottom: '1rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        <input
          type="password"
          placeholder="Enter salt key to view passwords"
          value={saltKey}
          onChange={e => setSaltKey(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #0ba29d44', marginRight: '0.5rem', minWidth: '180px', width: '100%', maxWidth: '320px' }}
        />
      </div>
      {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
      <div style={{ width: '100%', overflowX: 'auto' }}>
        <table style={{ minWidth: '400px', width: '100%' }}>
          <thead>
            <tr>
              <th>Site</th>
              <th>Username</th>
              <th>Password</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(entry => {
              let showDecrypted = viewId === entry.id;
              let decrypted = '';
              if (showDecrypted && saltKey) {
                try {
                  decrypted = decryptPassword(entry.password, saltKey);
                } catch {
                  decrypted = '';
                }
              }
              return (
                <tr key={entry.id}>
                  <td style={{ wordBreak: 'break-word', maxWidth: '120px' }}>{entry.site}</td>
                  <td style={{ wordBreak: 'break-word', maxWidth: '120px' }}>{entry.username}</td>
                  <td style={{ wordBreak: 'break-word', maxWidth: '180px' }}>
                    {!showDecrypted ? (
                      <>
                        <span style={{ fontFamily: 'monospace', color: '#888' }}>{entry.password}</span>
                        <button style={{ marginLeft: '0.5rem' }} onClick={() => handleView(entry.id, entry.password)}>View</button>
                      </>
                    ) : (
                      <span style={{ fontFamily: 'monospace', color: '#0ba29d' }}>{decrypted || 'Invalid salt'}</span>
                    )}
                  </td>
                  <td>
                    <button onClick={() => onEdit(entry)}>Edit</button>
                    <button onClick={() => onDelete(entry.id)}>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PasswordList;
