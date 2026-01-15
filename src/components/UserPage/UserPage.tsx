import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import type User from "../types/User";



export default function UserPage() {
  const { id } = useParams();
  const [user, setUser] = useState<User | undefined>(undefined);

  async function fetchUser(id: string | undefined) {
    const res = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`);
    const info = await res.json();
    setUser(info);
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUser(id);
  }, [id]);

  return (
    <div>
      UserPage
      <p>{user?.email}</p>
      <p>{user?.password}</p>
      <p>{user?.name}</p>
      <p>{user?.role}</p>
      <img src={user?.avatar} alt={user?.name} />
      <Link to={"/users"}>Back to users</Link>
    </div>
  );
}
