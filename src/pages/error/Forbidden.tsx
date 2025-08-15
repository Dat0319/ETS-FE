import { Link } from "react-router-dom";

const Forbidden = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-9xl font-bold text-gray-900">403</h1>
      <p className="mt-4 text-xl text-gray-600">Không có quyền truy cập</p>
      <p className="mt-2 text-gray-500">
        Bạn không có quyền truy cập vào trang này.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 hover:text-white"
      >
        Quay về trang chủ
      </Link>
    </div>
  );
};

export default Forbidden;
