import { useSelector } from "react-redux";
import type { StateType } from "../store";
import type { UseStateType } from "../store/userReducer";

export function useGetUserInfo() {
  const { username, nickname } = useSelector<StateType>(
    (state) => state.user,
  ) as UseStateType;
  return { username, nickname };
}
