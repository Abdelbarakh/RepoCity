export async function signIn(username:string,password:string) {
  return fetch('/session', {method:'POST', body:JSON.stringify({username,password})});
}
