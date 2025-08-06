import React, { useEffect, useState } from 'react';
import axios from '../axios';

function AdminUserList() {
    const [users, setUsers] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get('/api/users', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setUsers(res.data));
    }, [token]);

    return (
        <div>
            <h2>All Users</h2>
            <table border="1" cellPadding="8">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                </tr>
                </thead>
                <tbody>
                {users.map(u => (
                    <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminUserList;