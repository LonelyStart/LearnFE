import { useSelector } from 'react-redux'
import { stateType } from '../store/index'
import { UserStateType } from '../store/userReducer'

function useGetUserInfo() {
    const { username, nickname } = useSelector((state: stateType) => state.user) as UserStateType
    return { username, nickname }
}

export default useGetUserInfo
