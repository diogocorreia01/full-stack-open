import { useState } from 'react'

const Title = ({text}) => {
  return (
    <h1>{text}</h1>
  )
}

const Button = ({text, onClick}) => {
  return (
    <button onClick={onClick}>{text}</button>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)
  const [average, setAverage] = useState(0)

  const handleGoodClick = () => {
    const updatedGood = good + 1
    setGood(updatedGood)
    setTotal(total + 1)
    setAverage(average + 1)
    console.log(good)
  }

  const handleNeutralClick = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
    setTotal(total + 1)
    setAverage(average)
    console.log(neutral)
  }

  const handleBadClick = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
    setTotal(total + 1)
    setAverage(average - 1)
    console.log(bad)
  }

  const StatisticLine = ({text, value}) => {
    if (text === 'positive'){
      return (
      <tr>
        <td>{text} {value} %</td>
      </tr>
    )
    }
    return (
      <tr>
        <td>{text} {value}</td>
      </tr>
    )
  }

  const Statistics = ({valueGood, valueNeutral, valueBad, valueTotal, valueAverage}) => {
    if (total === 0) {
      return (
        <div>No feedback given</div>
      )
    }
    return (
      <table>
        <tbody>
          <StatisticLine text={'good'} value={valueGood}/>
          <StatisticLine text={'neutral'} value={valueNeutral}/>
          <StatisticLine text={'bad'} value={valueBad}/>
          <StatisticLine text={'all'} value={valueTotal}/>
          <StatisticLine text={'average'} value={valueAverage}/>
          <StatisticLine text={'positive'} value={(valueGood / valueTotal) * 100}/>
        </tbody>
      </table>
    )
  }

  return (
    <div>
      <Title text='give feedback'/>
      <Button text='good' onClick={handleGoodClick}/>
      <Button text='neutral' onClick={handleNeutralClick}/>
      <Button text='bad' onClick={handleBadClick}/>
      <Title text='statistics'/>
      <Statistics valueGood={good} valueNeutral={neutral} valueBad={bad} valueTotal={total} valueAverage={average / total}/>
    </div>
  )
}

export default App