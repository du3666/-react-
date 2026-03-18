import { useEffect, useState } from "react";
import { useRequest } from "ahooks";
import { useGetUserInfo } from "./useGetUserInfo";
import { getUserInfoService } from "../services/user";
import { loginReducer } from "../store/userReducer";
import { useDispatch } from "react-redux";

function useLoadUserData() {
  const dispatch = useDispatch();
  const [waitingUserData, setWaitingUserData] = useState(true);
  const { username } = useGetUserInfo();

  //ajax加载用户信息
  const { run: loadUserData } = useRequest(getUserInfoService, {
    manual: true,
    onSuccess: (res) => {
      const { username, nickname } = res;
      //将用户信息存储到redux store
      dispatch(loginReducer({ username, nickname }));
    },
    onFinally: () => {
      setWaitingUserData(false);
    },
  });
  useEffect(() => {
    if (username) {
      setWaitingUserData(false); //如果redux store存在用户信息，就不用重新加载
      return;
    }
    //如果redux store不存在用户信息，就从服务端加载

    loadUserData();
  }, [username]);
  return waitingUserData;
}
export default useLoadUserData;
