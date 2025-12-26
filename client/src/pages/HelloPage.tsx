import { useEffect, useState } from 'react'

export default function HelloPage() {
  const [apiMessage, setApiMessage] = useState('')

  useEffect(() => {
    // Call the /sampleApi endpoint when component mounts
    fetch('/api/helloApi')
      .then((res) => res.json())
      .then((data) => {
        setApiMessage(data.message)
      })
      .catch((err) => {
        console.error('Error fetching API:', err)
        setApiMessage('Error fetching API')
      })
  }, [])

  // useEffect(() => {
  //   // Call the /sampleApi endpoint when component mounts
  //   fetch('/api/duties')
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data.message);
  //     })
  //     .catch((err) => {
  //       console.error('Error fetching API:', err)
  //       console.log('Error fetching API')
  //     })
  // }, [])

  console.log("HeLLo...");

  return (
    <div className="centered">
      <h1>Hellosss:  {apiMessage}</h1>
    </div>
  )
}
