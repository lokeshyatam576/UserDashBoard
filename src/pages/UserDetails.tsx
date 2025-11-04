import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadUser } from '../features/users/usersSlice';

export default function UserDetailsPage(){
  const {id} = useParams();
  const dispatch = useAppDispatch();
  const user = useAppSelector(s=>s.users.selected);

  useEffect(()=>{ if(id) dispatch(loadUser(id)) }, [dispatch, id]);

  if(!user) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <h2>{user.name}</h2>
      <div><strong>Username:</strong> {user.username}</div>
      <div><strong>Email:</strong> {user.email}</div>
      <div><strong>Phone:</strong> {user.phone}</div>
      <div><strong>Website:</strong> <a href={user.website}>{user.website}</a></div>
      <div><strong>Role:</strong> {user.role}</div>
      <div><strong>Active:</strong> {user.isActive ? 'Yes' : 'No'}</div>

      <h3 style={{marginTop:12}}>Skills</h3>
      <ul>{user.skills.map((s:any,i:any)=><li key={i}>{s}</li>)}</ul>

      <h3>Available Slots</h3>
      <ul>{user.availableSlots.map((d:any,i:any)=><li key={i}>{new Date(d).toLocaleString()}</li>)}</ul>

      <h3>Address</h3>
      <div>{user.address.street}, {user.address.city} - {user.address.zipcode}</div>

      <h3>Company</h3>
      <div>{user.company.name}</div>

      <div style={{marginTop:12}}>
        <Link to={`/users/${user.id}/edit`} className="btn btn-primary">Edit</Link>
        <Link to="/" style={{marginLeft:8}} className="btn">Back</Link>
      </div>
    </div>
  );
}
