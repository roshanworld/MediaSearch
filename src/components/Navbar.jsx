
// import { Link } from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div className='flex justify-between items-center py-6 px-10 bg-(--c2) '>
//         <Link to='/' className='font-medium text-2xl'>MediaSearch</Link>
//         <div className='flex gap-5 items-center'>
//           <Link className='text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2' to='/'>Search</Link>
//           <Link className='text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2' to='/collection'>Collection</Link>
//         </div>
//       </div>
//   )
// }

// export default Navbar




//new


import { Link, useLocation } from "react-router-dom";
import { Search, Bookmark, Sparkles } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-(--c2)/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold sm:text-2xl"
        >
          {/* <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--c4) text-(--c1)">
            <Sparkles size={19} />
            
            
          </div> */}

          <span>MediaSearch</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-2 rounded-2xl bg-white/5 p-1.5">

          {/* Search */}
          <Link
            to="/"
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition sm:px-4 ${
              isActive("/")
                ? "bg-(--c4) text-(--c1) shadow-sm"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Search size={17} />
            <span className="hidden xs:inline sm:inline">
              Search
            </span>
          </Link>

          {/* Collection */}
          <Link
            to="/collection"
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition sm:px-4 ${
              isActive("/collection")
                ? "bg-(--c4) text-(--c1) shadow-sm"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Bookmark size={17} />
            <span className="hidden xs:inline sm:inline">
              Collection
            </span>
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;