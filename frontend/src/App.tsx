import "./App.css";
import FileUpload from "./component/FileUpload";

function App() {
  return (
    <div className="relative h-screen w-screen">
      
      {/* Background image */}
      <div className="absolute inset-0 bg-[url('./assets/macro-green-leaf.jpg')] bg-cover bg-center" />

      
      <div className="absolute inset-0 bg-gradient-to-r from-slate-700/50 via-gray-600/50 to-slate-700/80" />

      {/* Content */}
      <div className="relative z-10 flex justify-center items-center h-full gap-20 px-8">
        {/* Title */}
        <div className="text-right space-y-2 max-w-max ">
          <h1 className="text-5xl font-bold text-white drop-shadow-2xl tracking-tight">
            Plant Disease Detection
          </h1>
          <p className="text-xl text-gray-100 drop-shadow-lg font-semibold">
            Predict Early Blight, Late Blight or Healthy
          </p>
        </div>
        
        <FileUpload />
      </div>

    </div>
  );
}

export default App;
