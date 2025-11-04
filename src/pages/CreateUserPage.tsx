import React from 'react';
import { useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';

export default function CreateUserPage(){
  const navigate = useNavigate();
  return (
    <div>
      <h2>Create User</h2>
      <UserForm onDone={()=>navigate('/')} />
    </div>
  );
}
