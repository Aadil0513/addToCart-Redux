import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const TotalValue = () => {
    
    const counterValue = useSelector((state)=>state.counter.value)

    // const dispatch = useDispatch()
  return (




    <div>TotalValue {counterValue}</div>
  )
}

export { TotalValue}