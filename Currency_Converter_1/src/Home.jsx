import { useState } from "react";
import { currencyConverter } from "./API";

const Home = () => {
  const [amount, setAmount] = useState(0);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fromCur, setFromCur] = useState("INR");
  const [toCur, setToCur] = useState("USD");

  const fromArr = ["INR", "USD", "EUR", "GBP", "AUD", "OMR"];
  const fromCurrencies = () => {
    return fromArr.map((value, index) => {
      return (
        <option key={index} value={value}>
          {value}
        </option>
      );
    });
  };

  const toArr = ["USD", "INR", "EUR", "GBP", "AUD", "OMR"];
  const toCurrencies = () => {
    return toArr.map((value, index) => {
      return (
        <option key={index} value={value}>
          {value}
        </option>
      );
    });
  };

  const handelResult = async () => {
    console.log(fromCur, toCur);

    setLoading(true);
    if (fromCur === toCur) {
      setResult(amount);
      return;
    } else {
      try {
        const res = await currencyConverter(fromCur, toCur, amount);
        console.log(res);
        setResult(res.data.conversion_result);
        // setAmount(0);
      } catch (error) {
        console.log(error);
        setResult("No data found");
      }
    }
    setLoading(false);
  };

  return (
    <section className="currency-converter">
      <div className="converter-box">
        <h1>💱 Currency Converter</h1>
        <p
          style={{ textAlign: "center", opacity: "0.8", marginBottom: "20px" }}
        >
          Convert currencies instantly with real-time exchange rates
        </p>
        <div className="line"></div>
        <hr />
        <div>
          <label htmlFor="amount">
            Amount:
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
        </div>
        <div className="from-to">
          <div>
            <label>
              From:
              <select
                value={fromCur}
                onChange={(e) => setFromCur(e.target.value)}
              >
                {fromCurrencies()}
              </select>
            </label>
          </div>
          <div>
            <label>
              To:
              <select value={toCur} onChange={(e) => setToCur(e.target.value)}>
                {toCurrencies()}
              </select>
            </label>
          </div>
        </div>
        <button disabled={amount <= 0 || loading} onClick={handelResult}>
          {loading ? "Converting.." : "Convert"}
        </button>
        <div className="line"></div>
        {result && (
          <div className="result-box">
            <h2>Converted Amount</h2>
            <div className="result-value">
              {amount} {fromCur} = {result.toFixed(2)} {toCur}
            </div>
          </div>
        )}{" "}
      </div>
    </section>
  );
};

export default Home;
