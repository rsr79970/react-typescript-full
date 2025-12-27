import axios from "axios";
import { useEffect, useState, type FC  } from "react";
import type { IUser } from "../types/types";
import List from "./List";
import UserItem from "./UserItem";
import { useNavigate } from "react-router-dom"; // ✅ вместо useHistory

const UserPage: FC = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const navigate = useNavigate(); // ✅ замена useHistory

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const res = await axios.get<IUser[]>(
        "https://jsonplaceholder.typicode.com/users"
      );
      setUsers(res.data);
    } catch (e) {
      alert(e);
    }
  }

  return (
    <List
      items={users}
      renderItem={(user: IUser) => (
        <UserItem
          onClick={(user) => navigate(`/users/${user.id}`)} // ✅ правильный переход
          user={user}
          key={user.id}
        />
      )}
    />
  );
};

export default UserPage;