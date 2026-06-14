// Vì var có function scope nên cả 3 callback của setTimeout đều đang dùng chung biến i
// khi callback thực thi thì vòng lặp đã kết thúc, i = 3 nên in ra 3 3 3
// nên phải dùng let để mỗi lần lặp tạo một biến i riêng, kết quả sẽ là 0 1 2

for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);
}