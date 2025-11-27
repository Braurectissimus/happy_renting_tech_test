import { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { InputSimple } from '@components/form'
import { getUsers } from '@actions/userActions'

const UserSearch = ({ onResults }) => {
  const [query, setQuery] = useState('')

  const handleChange = useCallback(e => {
    setQuery(e.target.value)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      getUsers({ q: query }).then(onResults)
    }, 300)

    return () => clearTimeout(timer)
  }, [query, onResults])

  return (
    <InputSimple
      placeholder="Search by email..."
      value={query}
      onChange={handleChange}
    />
  )
}

UserSearch.propTypes = {
  onResults: PropTypes.func.isRequired
}

export default UserSearch
