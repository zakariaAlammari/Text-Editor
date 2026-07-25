function Header({ onSave }) {
  return (
    <header className="bg-slate-900 shadow-lg">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-white text-2xl font-bold">
          Modern Text Editor
        </h1>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          onClick={onSave}  //  هذا فقط اللي أضفناه
        >
          Save
        </button>

      </div>
    </header>
  );
}

export default Header;