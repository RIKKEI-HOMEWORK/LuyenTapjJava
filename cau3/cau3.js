// Sai vì Spread Operator (...) chỉ tạo bản copy địa chỉ tham chiếu

// Nếu object chứa mảng hoặc object lồng nhau thì vẫn tham chiếu đến dữ liệu cũ

// Để không làm thay đổi mảng privileges của state, cần sao chép luôn mảng đó bằng Spread

const state = {
    user: "Admin",
    privileges: ["read", "write"]
};

const newState = {
    ...state,
    privileges: [...state.privileges, "delete"]
};

console.log(state);
console.log(newState);