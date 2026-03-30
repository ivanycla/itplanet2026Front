
import { Link } from 'react-router-dom';
import { getRoleFromToken } from '../token/isValidTokenAndRole';

const AdminLink = () => {
  const roles =  getRoleFromToken(localStorage.getItem("token"));
  const canAccessAdmin = roles?.includes('ROLE_ADMIN');

  if (!canAccessAdmin) return null;

  return <Link to="/admin">Админка</Link>;
};
export default AdminLink