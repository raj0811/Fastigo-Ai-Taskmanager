
const Navbar = () => {


    const logout = () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    return (
        <nav className="bg-white shadow border rounded-xl mb-6">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">

                <div>
                    <h1 className="text-lg sm:text-xl font-bold text-blue-700">
                        Fastigo AI
                    </h1>
                    <p className="text-xs text-gray-500">
                        Project & Task Manager
                    </p>
                </div>

                <button
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;