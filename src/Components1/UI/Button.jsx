import { Link } from "react-router-dom";

const Button = ({ path, label }) => {
  return (
    <Link
      to={path}
      className="bg-black text-sm text-gray-100 px-4 py-1 rounded-full inline-block"
    >
      {label}
    </Link>
  );
};

export default Button;
