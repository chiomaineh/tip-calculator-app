import { useState } from "react";
import "./App.css";
import Dollar from "./assets/images/icon-dollar.svg";
import Person from "./assets/images/icon-person.svg";
import CustomTip from "./component/CustomTip";

function App() {
  const [bill, setBill] = useState("");
  const [people, setPeople] = useState<number | "">("");
  const [selectTip, setSelectTip] = useState<number | null>(null);

  const [isActive, setIsActive] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  
  // const [customTip, setCustomTip] = useState<number | null>(null);
  const billAmount = Number(bill); 
  const numberOfPeople = Number(people);
  const tipPercentage = selectTip ?? 0;

  const tipAmount =
    numberOfPeople > 0
      ? (billAmount * tipPercentage) / 100 / numberOfPeople
      : 0;

  const totalAmount =
    numberOfPeople > 0
      ? (billAmount * (1 + tipPercentage / 100)) / numberOfPeople
      : 0;

  const tipOptions = [5, 10, 15, 25, 30];

  const handleReset = () => {
    setBill("");
    setPeople("");
    setSelectTip(null);
    setIsActive(false);
  };

  return (
    <>
      <main className="bg-(--bgApp) h-screen flex flex-col shrink-0 gap-5 md:items-center md:justify-center py-5">
        <h2 className="text-4xl font-bold text-green-900 flex justify-center">
          SPLI <br /> TTER
        </h2>

        <div className="bg-white w-full md:w-[70%] lg:w-[60%] h-full  rounded-lg shadow-lg flex  flex-col justify-center p-6 md:h-fit md:flex-row  md:gap-5">
          {/* Bill Section */}
          <section className="md:w-1/2">
            <div className="flex flex-col gap-2">
              <label className="text-lg text-gray-500 font-semibold md:text-sm">
                Bill
              </label>

              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <img src={Dollar} alt="$" />
                </span>

                <input
                  type="text"
                  placeholder="0"
                  className="w-full h-10 bg-gray-100 rounded-md pl-8 pr-3 text-right focus:outline-none text-(--nonSelect) font-bold text-xl"
                  value={bill}
                  onChange={(e) => setBill(e.target.value)}
                  inputMode="numeric"
                  autoFocus
                />
              </div>
              <div className="flex flex-col gap-3 mt-4">
                <label className="text-lg text-gray-500 font-semibold md:text-sm">
                  Select Tip %
                </label>

                <div className="grid grid-cols-2 gap-3 mt-3 md:grid-cols-3">
                  {tipOptions.map((tip) => (
                    <button
                      key={tip}
                      className={` text-white rounded-md py-2 cursor-pointer ${selectTip === tip ? "bg-green-400" : "bg-(--nonSelect)"}`}
                      onClick={() => setSelectTip(tip)}
                    >
                      {tip}%
                    </button>
                  ))}

                  <button
                    className="bg-gray-100 text-(--nonSelect) rounded-md py-2 cursor-pointer"
                    onClick={() => setShowModal(true)}
                  >
                    Custom
                  </button>
                </div>
              </div>

              <label className="text-lg text-gray-500 font-semibold mt-4">
                Number of persons
              </label>

              <div className="relative mt-4">
                <span className="absolute left-3 top-1/2 -translate-y-1/2">
                  <img src={Person} alt="" />
                </span>

                <input
                  type="text"
                  placeholder="0"
                  inputMode="numeric"
                  className="w-full h-10 bg-gray-100 rounded-md pl-8 pr-3 text-right focus:outline-none text-(--nonSelect) font-bold text-xl"
                  value={people}
                  onChange={(e) => {
                    setPeople(Number(e.target.value));
                    setIsActive(true);
                  }}
                  autoFocus
                />
              </div>
            </div>
          </section>

          {/* Tip card section */}
          <section className="text-white mt-10 md:mt-0 md:w-1/2">
            <div className="bg-(--nonSelect) w-full h-full rounded-lg p-6 flex flex-col gap-10 md:h-90">
              <div className="flex justify-between items-center">
                <p className="text-sm">
                  Tip Amount <br />
                  <span className=" text-xs text-gray-200">/person</span>
                </p>

                <p className="text-green-500 text-3xl font-bold">
                  {tipAmount.toFixed(2)}
                </p>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-sm">
                  Total Bill <br />
                  <span className=" text-xs text-gray-200">/person</span>
                </p>

                <p className="text-green-500 text-3xl font-bold">
                  {totalAmount.toFixed(2)}
                </p>
              </div>

              <button
                className={`bg-(--resetButton) text-white rounded-md py-2 cursor-pointer mt-4 md:mt-20 uppercase ${!isActive ? "bg-green-400  opacity-40 cursor-not-allowed" : ""}`}
                onClick={handleReset}
                disabled={!isActive}
              >
                Reset
              </button>
            </div>
          </section>
        </div>

        {showModal && (
          <CustomTip
            onSubmit={(value) => {
              setSelectTip(value);
              setShowModal(false);
            }}
          />
        )}
      </main>
    </>
  );
}

export default App;
