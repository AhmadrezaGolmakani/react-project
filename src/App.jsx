import { useEffect, useRef, useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [notification, setNotafication] = useState(null);
  let countValue = useRef(0);
  const [numberInput, setNumberInput] = useState(0);

  useEffect(() => {
    if (countValue.current % 10 === 0 && countValue.current !== 0) {
      setNotafication(`تبریک! به عدد ${countValue.current} رسیدید`);
      setTimeout(() => {
        setNotafication(null);
      }, 3000);
    } else if (primeNumber(countValue.current) !== null) {
      setNotafication(`تبریک! عدد ${countValue.current} یک عدد اول است`);
    }
  }, [count]);

  const handleClickplus = () => {
    countValue.current += 1;
    setCount(count + 1);
  };
  const handleClickminus = () => {
    if (countValue.current > 0) {
      countValue.current -= 1;
      setCount(countValue.current);
    }
  };
  const onChangeHAndler = (e) => {
    setNumberInput(e.target.value);
    countValue.current = e.target.value;
  };
  const reset = () => {
    countValue.current = 0;
    setCount(countValue.current);
  };
  const handleClickplus5 = () => {
    countValue.current += 5;
    setCount(countValue.current);
  };

  const applyNumber = () => {
    const value = Number(numberInput);

    if (value < 0 || numberInput === "") return;

    countValue.current = value;
    setCount(value);
    setNumberInput("");
  };

  const primeNumber = (number) => {
    if (number < 2) return null;

    let isPrime = true;

    for (let i = 2; i < number; i++) {
      if (number % i === 0) {
        isPrime = false;
        break;
      }
    }

    return isPrime ? number : null;
  };

  return (
    <div
      dir="rtl"
      className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">شمارنده</p>
          <p className="mt-1 text-lg font-bold text-slate-800">عدد فعلی</p>
        </div>

        {count !== 0 && (
          <span
            className={`rounded-full px-3 py-1.5 text-sm font-bold ${
              count % 2 === 0
                ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200"
                : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
            }`}
          >
            {count % 2 === 0 ? "زوج" : "فرد"}
          </span>
        )}
      </div>

      <div className="mb-6 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-4 py-8 text-center ring-1 ring-slate-100">
        <span className="text-5xl font-extrabold tabular-nums tracking-tight text-slate-800">
          {count}
        </span>
      </div>
      <div className="mb-6 rounded-2xl border border-slate-100 bg-slate-50 p-4">
        <label className="mb-3 block text-sm font-bold text-slate-700">
          مقدار دلخواه
        </label>

        <div className="flex gap-2">
          <input
            type="number"
            value={numberInput}
            onChange={onChangeHAndler}
            placeholder="مثلاً 25"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-lg font-bold text-slate-800 outline-none transition placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />

          <button
            type="button"
            onClick={applyNumber}
            disabled={numberInput === ""}
            className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white shadow-md shadow-emerald-200 transition hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            اعمال
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-400">
          عدد موردنظر را وارد کنید و روی اعمال بزنید.
        </p>
      </div>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={handleClickplus}
          aria-label="افزایش عدد"
          className="flex-1 rounded-xl bg-indigo-600 py-3 text-2xl font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleClickplus5}
          aria-label="افزایش عدد"
          className="flex-1 rounded-xl bg-indigo-600 py-3 text-2xl font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200"
        >
          +5
        </button>

        <button
          type="button"
          onClick={reset}
          aria-label="بازنشانی"
          className="flex-1 rounded-xl bg-amber-400 py-3 text-2xl font-bold text-white shadow-md shadow-rose-200 transition hover:bg-rose-600 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200"
        >
          بازنشانی
        </button>
        <button
          type="button"
          onClick={handleClickminus}
          aria-label="کاهش عدد"
          className="flex-1 rounded-xl bg-rose-500 py-3 text-2xl font-bold text-white shadow-md shadow-rose-200 transition hover:bg-rose-600 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200"
        >
          −
        </button>
      </div>

      {notification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-white shadow-2xl"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-lg text-emerald-300">
            ✓
          </span>
          <span className="text-sm font-medium leading-6">{notification}</span>
        </div>
      )}
    </div>
  );
};

export default App;
