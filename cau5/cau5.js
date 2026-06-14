// Sai vì giá trị mặc định chỉ được sử dụng khi tham số là undefined hoặc không truyền

// Nếu truyền null thì status sẽ nhận đúng giá trị null

// Hàm sử dụng Rest Parameter để nhận danh sách sản phẩm và Template Literals
// để tạo chuỗi thông báo

// Nếu có sản phẩm thì liệt kê sản phẩm, ngược lại
// thông báo giỏ hàng trống

function createOrderMessage(user, status = "pending", ...items) {
    if (items.length > 0) {
        return `Khách hàng ${user} có đơn hàng ${status} gồm các món: ${items.join(", ")}.`;
    }

    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏ hàng trống.`;
}

console.log(createOrderMessage("Tuan", undefined, "Laptop", "Chuột"));
console.log(createOrderMessage("Lan", "completed"));
console.log(createOrderMessage("Hải", null, "Bàn phím cơ"));