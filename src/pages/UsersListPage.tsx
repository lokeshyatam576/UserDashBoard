import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadUsers, removeUser } from '../features/users/usersSlice';
import ConfirmModal from '../components/ConfirmModal';
import { toast } from 'react-toastify';

export default function UsersListPage(){
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(s=>s.users);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [sortBy, setSortBy] = useState<'name'|'email'|''>('');
  const [delId, setDelId] = useState<string | null>(null);

  useEffect(()=>{ dispatch(loadUsers()) }, [dispatch]);

  const navigate = useNavigate();

  const filtered = items.filter(u=>{
    if(query){ const q = query.toLowerCase(); if(!(u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))) return false }
    if(roleFilter && u.role !== roleFilter) return false
    if(activeFilter){ const v = activeFilter === 'active'; if(u.isActive !== v) return false }
    return true
  });

  if(sortBy){ filtered.sort((a,b)=> a[sortBy].localeCompare(b[sortBy])) }

  const start = (page-1)*pageSize;
  const pageItems = filtered.slice(start, start+pageSize);
  const pages = Math.ceil(filtered.length / pageSize) || 1;

  const confirmDelete = async ()=>{
    if(!delId) return;
    try{
      await dispatch(removeUser(delId)).unwrap();
      toast.success('Deleted');
    }catch(e){ toast.error('Failed') }
    setDelId(null);
  }

  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Users</h2>
        <Link to="/users/new" className="btn btn-primary">Create New User</Link>
      </div>

      <div style={{display:'flex', gap:8, marginTop:12, marginBottom:12}}>
        <input placeholder="Search name or email" value={query} onChange={e=>setQuery(e.target.value)} className="input" />
        <select value={roleFilter} onChange={e=>setRoleFilter(e.target.value)} className="input">
          <option value="">All roles</option>
          <option>Admin</option>
          <option>Editor</option>
          <option>Viewer</option>
        </select>
        <select value={activeFilter} onChange={e=>setActiveFilter(e.target.value)} className="input">
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value as any)} className="input">
          <option value="">Sort</option>
          <option value="name">Name</option>
          <option value="email">Email</option>
        </select>
      </div>

      <table className="table">
        <thead>
          <tr><th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Active</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {pageItems.map(u=>(
            <tr key={u.id}>
              <td><Link to={`/users/${u.id}`}>{u.name}</Link></td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.isActive ? 'Yes' : 'No'}</td>
              <td>
                <div className="flex">
                  <button className="btn" onClick={()=>navigate(`/users/${u.id}/edit`)}>Edit</button>
                  <button className="btn btn-danger" onClick={()=>setDelId(u.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{display:'flex', justifyContent:'space-between', marginTop:12}}>
        <div>Showing {Math.min(start+1, filtered.length)} - {Math.min(start+pageSize, filtered.length)} of {filtered.length}</div>
        <div className="flex">
          <button className="btn" onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
          <div style={{padding:'6px 10px'}}>{page} / {pages}</div>
          <button className="btn" onClick={()=>setPage(p=>Math.min(pages,p+1))}>Next</button>
        </div>
      </div>

      <ConfirmModal isOpen={!!delId} onRequestClose={()=>setDelId(null)} onConfirm={confirmDelete} title="Delete user" message="Are you sure you want to delete this user?" />
    </div>
  );
}
