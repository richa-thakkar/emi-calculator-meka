import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
const [loan,setLoan] = useState()
const [air,setAir] = useState()
const [lt,setLt] = useState()
const [memi, setMemi] = useState(0)
const [tpayment, setTpayment] = useState(0)
const [tinterest, setTinterest] = useState(0)
const [issubmit, setIssubmit] = useState(false)

// EMI = [P x R x (1+R)^N]/[(1+R)^N-1]. 

// E = Equated Monthly Instalment

// ‘P’ stands for principal amount loan:250000

// ‘R’ denotes applicable rate of interest air 6.5

// ‘N’ stands for the loan term or tenure lt 30

// total payment amount
// F = P(1 + i)^N.

{/* <strong>Monthly Payment:</strong> Rs.1580.17</p><p><strong>Total Payment:</strong> Rs.568861.22</p><p><strong>Total Interest:</strong> Rs.318861.22</p> */}

// a = p(1+rt)
// a-p

const handleSubmit = () => {
  setIssubmit(true)
  let mloan = lt * 12
  let mrate = air/100
  
  let a = [loan * (air/12) * (1+(air/12))**mloan]/[(1+(air/12))**mloan-1]
  let b = [loan*(1 + air)^lt]
  let c = (loan * (air/12) * (mloan))
  // let c = loan * ((1+(air/12))*mloan)
  setMemi(a)
  setTpayment(b)
  setTinterest(c)

  console.log('memi:',memi, 'tpayment' , tpayment , 'tinterest' , tinterest);
  



}

  return (
    <>
    <div style={{display: 'flex', flexDirection: 'column' , justifyContent:'center' , alignItems: 'flex-start', gap: '4%',width:'50%', marginInline:'auto',boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px', paddingInline: '2%' , borderRadius: '4%'}}>
      <div style={{marginBottom: '2%'}}>
      <h1>EMI Calculator</h1>
      <label >Loan amount (Rs.)</label>
      <br/>
      <input  type='number' onChange={(e) => setLoan(e.target.value)} placeholder='e.g., 250000' value={loan}/>
      </div>
      <div style={{marginBottom: '2%'}}>
       <label>Annual interest rate (%)</label>
         <br/>
      <input type='number' onChange={(e) => setAir(e.target.value)}placeholder='e.g., 6.5' value={air}/>
      </div>
      <div style={{marginBottom: '2%'}}>
 <label>Loan term (in years)</label>
   <br/>
      <input type = 'number' onChange={(e) => setLt(e.target.value)} placeholder='e.g., 30' value={lt}/>
      </div>
      <div style={{marginBottom: '2%',}}>
        <button style={{width: '300px', paddingBlock:'8px', backgroundColor: 'blue',color:'white'}} onClick={handleSubmit}>Calculate</button>
      </div>

      {
issubmit && (
  <div>
    <h4>Monthly Emi payment:{memi}</h4>
    <h4>Total Payment: {tpayment}</h4>
    <h4>Total interest: {tinterest}</h4>

  </div>
)

      }
      </div>




     
    </>
  );
}

export default App;
