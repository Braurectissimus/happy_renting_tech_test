import { useState, useEffect, useCallback } from 'react'
import Users from './users'
import UserSearch from './userSearch'
import { getUsers } from '@actions/userActions'

const UsersWrapper = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    getUsers().then(setUsers)
  }, [])

  const handleSearchResults = useCallback(results => {
    setUsers(results)
  }, [])

  return (
    <div>
      <UserSearch onResults={handleSearchResults} />
      <Users users={users} />
    </div>
  )
}

UsersWrapper.propTypes = {
}

export default UsersWrapper
