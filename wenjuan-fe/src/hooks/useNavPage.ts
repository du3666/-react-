import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useGetUserInfo } from "./useGetUserInfo";
import {
  isLoginOrRegister,
  MANAGE_INDEX_URL,
  isNoNeedUserInfo,
  LOGIN_URL,
} from "../router";

function useNavPage(waitingUserData: boolean) {
  //   const [navPage, setNavPage] = useState<NavPage>(NavPage.Home);
  const { username } = useGetUserInfo();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (waitingUserData) return;

    //已经登录了
    if (username) {
      if (isLoginOrRegister(pathname)) {
        navigate(MANAGE_INDEX_URL);
      }
      return;
    }
    //未登录
    if (isNoNeedUserInfo(pathname)) {
      return;
    } else {
      navigate(LOGIN_URL);
    }
  }, [username, waitingUserData]);
}
export default useNavPage;
