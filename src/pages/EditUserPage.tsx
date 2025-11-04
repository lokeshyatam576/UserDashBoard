import { UserForm } from "../components/UserForm";
import { useAppSelector } from "../store/hooks";
import { useParams } from "react-router-dom";

export const EditUser = () => {
  const { id } = useParams();
  const { selectedUser } = useAppSelector((state) => state.users);

  if (!selectedUser || selectedUser.id !== id) return <p>Loading...</p>;

  return <UserForm initialData={selectedUser} isEdit />;
};
