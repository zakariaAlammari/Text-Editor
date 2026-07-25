import Header from "./components/Header/Header";   
import Toolbar from "./components/Toolbar/Toolbar";
import Editor from "./components/Editor/Editor";
import StatusBar from "./components/StatusBar/StatusBar";

function App(){
  return(
   <div className="min-h-screen bg-slate-100">
    <Header />

    <main className="max-w-5xl mx-auto py-8 px-4">

      <Editor />
    </main>
   </div>
  );
}
export default App;