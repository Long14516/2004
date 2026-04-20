import AsyncStorage from '@react-native-async-storage/async-storage';

// ===== KEY =====
const USER_KEY = "USER";
const CART_KEY = "CART";
const ORDER_KEY = "ORDERS";

// ===== AUTH =====
export const saveUser = async (user: any) => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (e) {
    console.log("Save user error", e);
  }
};

export const getUser = async () => {
  try {
    const data = await AsyncStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.log("Get user error", e);
  }
};
export const logout = async () => {
  try {
    await AsyncStorage.removeItem(USER_KEY); // chỉ xóa session
  } catch (e) {
    console.log("Logout error", e);
  }
};
// ===== CART =====
export const getCart = async () => {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.log(e);
    return [];
  }
};

export const saveCart = async (cart: any[]) => {
  try {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.log(e);
  }
};

// ===== ORDER =====
export const getOrders = async () => {
  try {
    const data = await AsyncStorage.getItem(ORDER_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.log(e);
    return [];
  }
};

export const saveOrder = async (order: any) => {
  try {
    const orders = await getOrders();
    const newOrders = [order, ...orders];
    await AsyncStorage.setItem(ORDER_KEY, JSON.stringify(newOrders));
  } catch (e) {
    console.log(e);
  }
};


const saveAccount = async (user: any) => {
  try {
    const data = await AsyncStorage.getItem("ACCOUNT");
    let accounts = data ? JSON.parse(data) : [];

    accounts.push(user);

    await AsyncStorage.setItem("ACCOUNT", JSON.stringify(accounts));
  } catch (e) {
    console.log(e);
  }
};

export { saveAccount };
export const getAccount = async () => {
  try {
    const data = await AsyncStorage.getItem("ACCOUNT");
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.log(e);
  }
};