import { useState,useEffect } from "react"
// import { useFormState } from "react-dom"
// import { error } from "console"
// type Tip = {
//   bill:number,
//   tip:number,
//   people: number,
//   tip_amount:number,
//   total:number
// }
const App = () => {
  const [people, setPeople] = useState<number >(0);
  const [bill, setBill] = useState<number>(0);
  const [tip, setTip] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [tipAmount, setTipAmount] = useState<number>(0);
  
  const calculateTip = () => {
    setTotal(( (tip/100) * bill) * people)
    setTipAmount((tip / 100) * bill);
  }
  // const onChange = async (e: any)=>{
  //   setBill( await useFormState<number>(bill,people));
  //   if(!bill){
  //     e.preventDefault();
  //   }
  // }

  useEffect(() => {
  console.log("Calculating tip...");
  console.log("Bill:", bill);
  console.log("People updated:", people);
  console.log("Tip:", tip);
  console.log("Total:", total);
  calculateTip()
}, [bill,people,tip,total]);
  // Reset handler
  const handleReset = () => {
    setPeople(0);
    setBill(0);
    setTip(0);
    setTotal(0);
    setTipAmount(0);
  };
  return (
    <div className="app m-auto">
      <div className="title m-15  font-bold text-[13px] text-gray-500">
        <p className=" flex justify-center tracking-[0.5em] ">SPLI</p>
        <p className="flex justify-center tracking-[0.5em]">TTER</p>
      </div>
      <div className="calc-border  bg-white gap-5 h-80  w-[50%] rounded-2xl text-start m-auto md:flex items-center justify-between">
        <div className="calc w-70 h-70 ml-8">
          <div className="bill mb-5">
            <p className="text-sm text-[var(--placeholder)]">Bill</p>
            <input 
              type="text" 
              name="bill" id="bill" 
              placeholder="$"
              value={bill}
              onChange={(e) => {
                setBill(Number(e.target.value))
              }}
              className="text-[24px] text-[var(--bg-green-400)] cursor-pointer text-end w-full rounded-sm bg-[var(--bg-input-50)] hover:border-[var(--color-green-100)] hover:border-2 p-1"  
            />
          </div>
          <p className="text-[12px] mb-2 text-[var(--placeholder)] font-bold">Select Tip %</p>
          <div className="select-tip flex items-center justify-between cursor-pointer gap-2 text-center text-white font-bold text-[24px] ">
            <div onClick={() => {setTip(5)}} className="tips w-[85px] h-9 rounded-sm mb-2 " >5%</div>
            <div onClick={() => {setTip(10)}} className="tips w-[85px] h-9 rounded-sm  mb-2">10%</div>
            <div onClick={() => {setTip(15)}} className="tips w-[85px] h-9 rounded-sm mb-2">15%</div>
          </div>
          <div className="select-tip flex justify-between cursor-pointer text-center text-white font-bold mb-5 text-[24px] ">
            <div onClick={() => {setTip(25)}} className="tips w-[85px] h-9 rounded-sm mb-2">25%</div>
            <div onClick={() => {setTip(50)}} className="tips w-[85px] h-9 rounded-sm mb-2">50%</div>
            <input 
              type="text" 
              name="custom-value" 
              id="custom-value" 
              placeholder="custom" 
              value={tip}
              onChange={(e) => {
                setTip(Number(e.target.value))

              }}
              className="text-[24px] bg-[var(--bg-input-50)] text-end text-[var(--bg-green-400)] placeholder-shown:disabled:z-10 w-21 h-9 rounded-sm hover:border-[var(--color-green-100)] hover:border-2 p-1"
            />
          </div>
          <div className="people">
            <div className="flex flex-row items-center justify-between mb-1">
              <p className="text-sm text-[var(--placeholder)]">Number of People</p>
              {people === 0 && (
                <p className="text-red-500 text-xs font-bold ml-2">Can't be Zero.</p>
              )}
            </div>
            <input 
              type="number" 
              name="people" 
              id="people" 
              placeholder="0" 
              value={people}
              onChange={(e) => {
                setPeople(Number(e.target.value))
              }}  
              className={people === 0 
                ?
                "text-[24px] bg-[var(--bg-input-50)] text-[var(--bg-green-400)] hover:border-red-500 hover:border-2 p-1 placeholder-shown:disabled:z-10 w-full rounded-sm"
                :
                "text-[24px] bg-[var(--bg-input-50)] text-[var(--bg-green-400)] placeholder-shown:disabled:z-10 w-full rounded-sm"
              }
            />
          </div>
        </div>
        <div className="result w-70 h-70 rounded-2xl bg-[var(--bg-result)] items-end mr-5 text-sm ">
          <div className="tip-amount flex justify-evenly mt-8 ">
            <div className="person">
              <p className="text-[var(--text-white-50)]">Tip Amount</p>
              <p className="text-[var(--placeholder)]">/ person</p>
            </div>
            <p className="text-[30px] text-[var(--color-green-100)]">${tipAmount}</p>
          </div>          
          <div className="total flex justify-evenly mt-3 text-center ">
            <div className="person text-start">
              <p className="text-[var(--text-white-50)]">Total</p>
              <p className="text-[var(--placeholder)]">/ person</p>
            </div>
            <p className="text-[30px] text-[var(--color-green-100)]">${total}</p>
          </div>
          <button 
            type="submit" 
            onClick={handleReset}
            className="reset w-60 rounded-sm mx-[1.2rem] mt-20 h-9 bg-[var(--bg-green-400)] text-[var(--placeholder)] hover:bg-[var(--color-green-100)] hover:text-[var(--text-white-50)] hover:scale-100 cursor-pointer"
          >
            RESET
          </button>
        </div>
      </div>
    </div>
  )
}

export default App