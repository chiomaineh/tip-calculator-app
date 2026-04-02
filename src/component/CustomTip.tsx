import { useState } from "react";

interface CustomTipProps { 
  onSubmit: (value: number) => void;
}

function CustomTip({ onSubmit }: CustomTipProps) {
  const [tip, setTip] = useState("");
  return (
    <div className="bg-black/40 backdrop-blur-sm fixed inset-0 min-h-screen flex justify-center items-center z-50 transition-opacity duration-300 ease-out animate-fadeIn ">
      
      <section className="bg-white p-6 rounded-xl shadow-lg max-w-md w-full text-center transform transition-all duration-300 ease-out scale-95 animate-scaleIn flex flex-col gap-3">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(Number(tip));
          }}
        >
          <label className="text-lg text-gray-500 font-semibold md:text-sm">
            Enter your desired tip % 
          </label>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            max="100"
            placeholder="0"
            className="w-full h-10 bg-gray-100 rounded-md pl-3 pr-3 text-right focus:outline-none text-(--nonSelect) font-bold text-xl"
            onChange={(e) => setTip(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onSubmit(Number(tip));
              }
            }}
            autoFocus
          />
        </form>
      </section>
    </div>
  );
}

export default CustomTip;
