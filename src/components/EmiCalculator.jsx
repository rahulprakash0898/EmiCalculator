import React, { useReducer, useEffect } from "react";
import Style from "./EmiCalculator.module.css";

const initialState = {
  loanAmount: 1300000,
  interestRate: 4.25,
  loanTenure: 8,
  tenureType: "years",
  emi: null,
  totalInterest: null,
  totalAmount: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOAN_AMOUNT':
      return { ...state, loanAmount: action.payload };
    case 'SET_INTEREST_RATE':
      return { ...state, interestRate: action.payload };
    case 'SET_LOAN_TENURE':
      return { ...state, loanTenure: action.payload };
    case 'SET_TENURE_TYPE':
      return { ...state, tenureType: action.payload };
    case 'SET_EMI':
      return { ...state, emi: action.payload };
    case 'SET_TOTAL_INTEREST':
      return { ...state, totalInterest: action.payload };
    case 'SET_TOTAL_AMOUNT':
      return { ...state, totalAmount: action.payload };
    default:
      return state;
  }
};

const EmiCalculator = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const calculateEMI = (amount, rate, tenure) => {
    const monthlyRate = rate / 12 / 100;
    return ((amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1)).toFixed(2);
  };

  const calculateInterestPayable = (emi, tenure, principal) => {
    return (emi * tenure - principal).toFixed(2);
  };

  useEffect(() => {
    const tenureInMonths = state.tenureType === "years" ? state.loanTenure * 12 : state.loanTenure;
    let calculatedEMI = calculateEMI(state.loanAmount, state.interestRate, tenureInMonths);
    dispatch({ type: 'SET_EMI', payload: calculatedEMI });

    let calculatedInterest = calculateInterestPayable(calculatedEMI, tenureInMonths, state.loanAmount);
    dispatch({ type: 'SET_TOTAL_INTEREST', payload: calculatedInterest });

    let totalAmount = Number(state.loanAmount) + Number(calculatedInterest);
    dispatch({ type: 'SET_TOTAL_AMOUNT', payload: totalAmount });
  }, [state.loanAmount, state.interestRate, state.loanTenure, state.tenureType]);

  return (
    <div className={Style.mainContainer}>
      <div className={Style.leftContainer}>
        <h1>EMI Calculator</h1>

        <h3>Select the loan amount range</h3>
        <div className={Style.rangeSelector}>
          <label>
            <input
              type="radio"
              name="loan-range"
              checked={state.loanAmount <= 10000000}
              onChange={() => dispatch({ type: 'SET_LOAN_AMOUNT', payload: 1300000 })}
            />
            0 - 1 Crore
          </label>
          <label>
            <input
              type="radio"
              name="loan-range"
              onChange={() => dispatch({ type: 'SET_LOAN_AMOUNT', payload: 30000000 })}
            />
            1 Crore - 5 Crore
          </label>
          <label>
            <input
              type="radio"
              name="loan-range"
              onChange={() => dispatch({ type: 'SET_LOAN_AMOUNT', payload: 100000000 })}
            />
            5 Crore - 30 Crore
          </label>
        </div>

        <h3>Loan Amount</h3>
        <h2>₹ {state.loanAmount.toLocaleString()}</h2>
        <input
          type="range"
          min="100000"
          max="100000000"
          step="100000"
          value={state.loanAmount}
          onChange={(e) => dispatch({ type: 'SET_LOAN_AMOUNT', payload: Number(e.target.value) })}
        />
        <div className={Style.scale}>
          <span>₹1L</span>
          <span>₹10Cr</span>
        </div>

        <h3>Illustrative Interest Rate p.a.</h3>
        <h2>{state.interestRate}%</h2>
        <input
          type="range"
          min="1"
          max="20"
          step="0.1"
          value={state.interestRate}
          onChange={(e) => dispatch({ type: 'SET_INTEREST_RATE', payload: Number(e.target.value) })}
        />
        <div className={Style.scale}>
          <span>1%</span>
          <span>20%</span>
        </div>

        <h3>Tenure</h3>
        <div className={Style.tenureToggle}>
          <input
            type="number"
            min="1"
            max={state.tenureType === "years" ? "30" : "360"}
            value={state.loanTenure}
            onChange={(e) => dispatch({ type: 'SET_LOAN_TENURE', payload: Number(e.target.value) })}
          />
          <span>{state.tenureType === "years" ? "Years" : "Months"}</span>
          <label className={Style.toggleSwitch}>
            <input
              type="checkbox"
              onChange={(e) => dispatch({ type: 'SET_TENURE_TYPE', payload: e.target.checked ? "months" : "years" })}
            />
            <span className={Style.slider}></span>
          </label>
        </div>
        <div className={Style.scale}>
          <span>{state.tenureType === "years" ? "1 Year" : "12 Months"}</span>
          <span>{state.tenureType === "years" ? "30 Years" : "360 Months"}</span>
        </div>
      </div>

      <div className={Style.rightContainer}>
        <div className={Style.upperRight}>
          <div>
            <strong>Principal amount</strong>
            <h3>₹{state.loanAmount.toLocaleString()}</h3>
            <strong>Interest amount</strong>
            <h3>₹{state.totalInterest}</h3>
            <strong>Total amount payable</strong>
            <h3>₹{state.totalAmount.toLocaleString()}</h3>
          </div>
        </div>

        <div className={Style.emiDisplay}>
          <h2>Your Monthly EMI is <span>₹{state.emi}</span></h2>
        </div>

        <button className={Style.applyButton}>APPLY FOR HOME LOAN</button>
      </div>
    </div>
  );
};

export default EmiCalculator;
