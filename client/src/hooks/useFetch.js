import { useCallback, useEffect, useState } from 'react'

// მონაცემების წამოღება loading / error მდგომარეობებით.
// fetcher უნდა იყოს მუდმივი ფუნქცია (კომპონენტის გარეთ აღწერილი).
export default function useFetch(fetcher) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setData(await fetcher())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [fetcher])

  useEffect(() => {
    reload()
  }, [reload])

  return { data, setData, loading, error, reload }
}
