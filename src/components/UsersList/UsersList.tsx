import { Suspense, useEffect, useState } from "react";
import type User from "../types/User";
import UserPage from "../UserPage/UserPage";


export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  async function fetchUsers() {
    const res = await fetch("https://api.escuelajs.co/api/v1/users");
    const usersInfo = await res.json();
    setUsers(usersInfo);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        {users.map((user: User ) => (
          <UserPage key={user.id} {...user} />
        ))}
      </Suspense>
    </div>
  );
}
