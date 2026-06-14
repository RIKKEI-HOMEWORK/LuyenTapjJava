// Vì map() chỉ dùng để biến đổi dữ liệu chứ không loại bỏ phần tử
// nên để có thể lấy đúng mảng id của admin đang hoạt động phải dùng filter() lọc
// rồi dùng map() để lấy id

const users = [
    { id: 1, role: "admin", active: true },
    { id: 2, role: "user", active: false },
    { id: 3, role: "admin", active: true }
];

const adminIds = users
    .filter(user => user.role === "admin" && user.active)
    .map(user => user.id);

console.log(adminIds);