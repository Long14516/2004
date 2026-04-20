# 📱 React Native Shopping App

## 👤 Thông tin sinh viên

* **Họ tên:** Ngô Hoàng Long
* **MSSV:** 23810310184

---

## 🚀 Mô tả ứng dụng

Ứng dụng mua sắm được xây dựng bằng **React Native + Expo**, bao gồm các chức năng:

### 🔐 1. Xác thực & Lưu đăng nhập

* Đăng nhập bằng tài khoản
* Lưu thông tin user/token bằng **AsyncStorage**
* Tự động đăng nhập khi mở lại app (Auto Login)
* Đăng xuất (Logout) và xóa toàn bộ dữ liệu

---

### 🛒 2. Giỏ hàng

* Thêm sản phẩm vào giỏ hàng
* Lưu giỏ hàng bằng **AsyncStorage**
* Giữ dữ liệu khi reload app
* Chức năng:

  * Tăng / giảm số lượng
  * Xóa sản phẩm khỏi giỏ

---

### 📦 3. Đơn hàng

* Checkout và lưu đơn hàng vào **AsyncStorage**
* Hiển thị danh sách đơn hàng
* Mỗi đơn gồm:

  * Danh sách sản phẩm
  * Tổng tiền
  * Thời gian đặt hàng
* Có màn hình **Track Order**

---

## 🛠️ Công nghệ sử dụng

* React Native (Expo)
* TypeScript
* React Navigation
* AsyncStorage:

  ```
  @react-native-async-storage/async-storage
  ```

---

## 📂 Cấu trúc project

```
src/
 ├── screens/
 ├── navigation/
 ├── services/
 │    └── storage.js
 ├── data/
 └── assets/
```

---

## ⚙️ Cách chạy ứng dụng

### 1. Cài dependencies

```bash
npm install
```

### 2. Chạy app

```bash
npx expo start
```

---

## 💾 Cách hoạt động của AsyncStorage

### 🔹 AsyncStorage hoạt động như thế nào?

* Là bộ nhớ **key-value** trên thiết bị
* Lưu dữ liệu dạng **string**
* Muốn lưu object → dùng:

  ```js
  JSON.stringify(data)
  ```
* Khi lấy ra:

  ```js
  JSON.parse(data)
  ```
* Hoạt động **bất đồng bộ (async/await)**

---

### 🔹 Vì sao dùng AsyncStorage thay vì state?

| State                      | AsyncStorage         |
| -------------------------- | -------------------- |
| Mất khi reload app         | Giữ dữ liệu lâu dài  |
| Chỉ dùng trong runtime     | Lưu vĩnh viễn        |
| Không dùng cho persistence | Dùng cho login, cart |

👉 Vì vậy:

* Login → cần lưu
* Cart → cần giữ
* Orders → cần tồn tại lâu dài

---

### 🔹 So sánh AsyncStorage vs Context API

| AsyncStorage         | Context API       |
| -------------------- | ----------------- |
| Lưu dữ liệu lâu dài  | Chia sẻ state     |
| Bị mất nếu xóa app   | Reset khi reload  |
| Dùng cho persistence | Dùng cho UI state |
| Async                | Sync              |

👉 Kết luận:

* AsyncStorage = lưu dữ liệu
* Context = quản lý state

---

## 📸 Demo (bắt buộc)

### Ảnh:

![App UI](./src/assets/long1.jpg)
![App UI](./src/assets/long2.jpg)
![App UI](./src/assets/long3.jpg)
![App UI](./src/assets/long4.jpg)
![App UI](./src/assets/long5.jpg)
![App UI](./src/assets/long6.jpg)
![App UI](./src/assets/long7.jpg)
![App UI](./src/assets/long8.jpg)
![App UI](./src/assets/long9.jpg)


---

## 🎥 Video demo


[👉 Xem video tại đây](./src/assets/video.mp4)

---

## 📦 GitHub

* Có ít nhất **5 commits**
* Ví dụ commit:

```
feat: login with asyncstorage
feat: cart persistence
feat: order storage
fix: navigation bug
```

---

## ✅ Kết luận

Ứng dụng đã hoàn thành đầy đủ:

* Xác thực người dùng
* Giỏ hàng persistent
* Lưu đơn hàng
* Sử dụng AsyncStorage đúng chuẩn

---
# 2004
# 2004
# 2004
