import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserList } from "./pages/UserList";
import { UserForm } from "./components/UserForm";
import  UserDetails  from "./pages/UserDetails";
import { EditUser } from "./pages/EditUserPage";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/create" element={<UserForm />} />
        <Route path="/details/:id" element={<UserDetails />} />
        <Route path="/edit/:id" element={<EditUser />} />
      </Routes>
    </BrowserRouter>
  );
};
