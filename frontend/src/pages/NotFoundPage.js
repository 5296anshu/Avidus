import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 text-center text-white">
    <div>
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-xl">Page not found.</p>
      <Link to="/" className="mt-8 inline-block rounded-2xl bg-white text-slate-950 px-6 py-3 font-semibold">
        Go back home
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
