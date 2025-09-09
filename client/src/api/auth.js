import axios from "./axios";
export async function handleSignup(values) {
  try {
    const { username, email, password, passwordConfirm } = values;

    if (!username || !email || !password || !passwordConfirm) {
      throw new Error("All fields are requirsssed");
    }

    if (password !== passwordConfirm) {
      throw new Error("Passwords do not match");
    }
    await new Promise((resolve) => setTimeout(resolve, 10000));
    const { data } = await axios.post(
      "/api/auth/register",
      {
        username,
        email,
        password,
        passwordConfirm,
      },
      {
        withCredentials: true,
      }
    );

    console.log(data);

    return true;
  } catch (err) {
    if (err.message) {
      throw new Error(err.message);
    } else if (err.response) {
      throw new Error(err.response.data.message);
    }
    throw new Error("something went wrong");
  }
}
export async function handleLogin(values) {
  try {
    const { email, password } = values;

    if (!email || !password) {
      throw new Error("All fields are requirsssed");
    }
    // await new Promise((resolve) => setTimeout(resolve, 10000));

    const { data } = await axios.post(
      "/api/auth/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );

    console.log(data);

    return true;
  } catch (err) {
    if (err.message) {
      throw new Error(err.message);
    } else if (err.response) {
      throw new Error(err.response.data.message);
    }
    throw new Error("something went wrong");
  }
}
export async function logout() {
  try {
    const data = await axios.post(
      `/api/auth/logout`,
      {},
      {
        withCredentials: true,
      }
    );
    const { status, message } = data;
    console.log(status, message);
    return data;
  } catch {
    throw new Error("something went wrong xxx");
  }
}

export async function fetchUser() {
  try {
    const { data } = await axios.get(`/api/auth/me`);
    const { status, user } = data;
    // console.log(status, message);
    return user;
  } catch {
    throw new Error("something went wrong xxx");
  }
}
