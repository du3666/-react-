// 存储及获取usertoken
const TOKEN_KEY = "TOKEN";
// 存储token
export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}
// 获取token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}
// 删除token
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}
