import { useReducer } from "react";

// 1️⃣ Initial State
const initialState = {
  isLoggedIn: false,
  user: null,
};

// 2️⃣ Reducer Function
function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return {
        isLoggedIn: true,
        user: action.payload,
      };

    case "LOGOUT":
      return {
        isLoggedIn: false,
        user: null,
      };

    default:
      return state;
  }
}

function LoginApp() {
  // 3️⃣ useReducer
  const [state, dispatch] = useReducer(authReducer, initialState);

  return (
    <div>
      <h1>Login System</h1>

      {state.isLoggedIn ? (
        <>
          <h2>Welcome, {state.user}</h2>
          <button onClick={() => dispatch({ type: "LOGOUT" })}>
            Logout
          </button>
        </>
      ) : (
        <>
          <h2>Please Login</h2>
          <button
            onClick={() =>
              dispatch({ type: "LOGIN", payload: "Palak" })
            }
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default LoginApp;
