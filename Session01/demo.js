// Cách khai báo biến: var(trước năm 2015 đến nay), let, const (từ năm 2015 đến nay) (dùng let vs const)
// Các kiểu đặt tên biến: camel case (userName) (nên dùng), snack case (user_name), pascal case (UserName)
// 1. Từ khoá var
var userName = "Nguyễn Văn A";

console.log("Giá trị của userName: ", userName);

// 1.1. Tiểu chí khai báo lại (có)
var userName = "Lê Văn B"
console.log("Giá trị của userName sau khi khai báo lại: ", userName);

// 1.2. Tiêu chí gán lại giá trị (có)
userName = "Nguyễn Văn C";
console.log("Giá trị của userName sau khi gán lại: ", userName);

// 1.3. Phạm vi của biến (global - Toàn cục)

// 1.4. Cơ chế hoisting - Có thể sử dụng biến trước khi khai báo (có)
age = 10;
console.log("age: ", age); //sử dụng

var age = 20;


//  2. Từ khoá let
let address = "Thanh Xuân, Hà Nội";
console.log("Giá trị của biến address = ", address);

//  2.1. Khai báo lại (không)
// let address = "ncnc";

// 2.2. Gán lại giá trị (có)
address = "Cầu Giấy, Hà Nội";
console.log("Giá trị của address sau khi gán lại: ", address);

// 2.3. Phạm vi của biến (block)

// 2.4. Cơ chế hoisting (có - tuy nhiên biến được lưu trữ bên trong TDZ 'vùng chế tạm thời')
// console.log("email: ", email);
// let email = "nva@gmail.com";

// 3. Từ khoá const
const gender = "Nam";

// 3.1 Khai báo lại (không)

// 3.2. Gán lại giá trị (không)

// 3.3 Phạm vi của biến (block) {ngoặc nhọn là 1 block}

// 3.4 Cơ chế hoisting (có - Tương tự như let)

// Các kiểu dữ liệu cơ bản trong javascript
// number, string, boolean, null (mất định hướng chưa xác định được), undefined (không xác định), NaN (Not a Number)

let firstNumber = 10;
let secondNumber = 30;

console.log(
    firstNumber + " + " + secondNumber + " = ", 
    firstNumber + secondNumber
);
console.log(
    firstNumber + " - " + secondNumber + " = ", 
    firstNumber - secondNumber
);
console.log(
    firstNumber + " * " + secondNumber + " = ", 
    firstNumber * secondNumber
);
console.log(
    firstNumber + " / " + secondNumber + " = ", 
    firstNumber / secondNumber
);
console.log(
    firstNumber + " % " + secondNumber + " = ", 
    firstNumber % secondNumber
);

// 2. Kiểu dữ liệu chuỗi
let positionName = "   Giám đốc   ";
let departmentName = "Phòng marketing";

// Output: Vị trí: Giám đốc - Phòng ban: Phòng marketting
console.log("Vị trí: " + positionName + " - " + "Phòng ban: " + departmentName);

// Lấy ra chiều dài của 1 chuỗi
console.log("Chiều dài của Phòng marketting: ", departmentName.length);


// Template string: Kí tự ``
console.log(`Vị trí: ${positionName.trim()} - Phòng ban: ${departmentName.toUpperCase()}`); //trim(xoá trắng đầu cuối), toUpper,lowerCase(viết hoa, viết thường)

// 3. Kiểu dữ liệu boolean (true/false)

// 4. Kiểu dữ liệu null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị // của nó là gì, nên gán là null)

// 5. Kiểu dữ liệu undefined (được sử dụng khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("Email ", email);

// 6. Kiểu dữ liệu NaN (Not a Number)
console.log("Result: ", 10 / "abc");

// Nhập dữ liệu (Lấy dữ liệu từ người dùng)
// let phoneNumber = prompt("Vui lòng nhập số điện thoại")

// console.log("phoneNumber: ", typeof phoneNumber);

// Xuất dữ liệu theo dạng hộp thoại
// alert("Xin chào các bạn");

// Lấy xác nhận từ người dùng
// let isConfirm = confirm("Bạn có chắc chắn muốn đăng xuất không?");

// console.log("isConfirm: ", isConfirm);

// Chuyển đổi dữ liệu tường minh
// Chuyển đổi từ số sang chuỗi
let thirdNumber = 20;
// console.log("Kiểu dữ liệu: ", String(thirrdNumber));
console.log("Kiểu dữ liệu: ", thirdNumber.toString());

// Chuyển đổi từ chuỗi sang số
let numberString = "1234"
// console.log("Kết quả sau khi chuyển đổi: ", Number(numberString));
// console.log("Kết quả sau khi chuyển đổi: ", parseInt(numberString));
console.log("Kết quả sau khi chuyển đổi: ", +numberString);

// Chuyển đổi từ 1 giá trị cụ thể thành kiểu boolean
console.log("Kết quả sau khi chuyển đổi: ", Boolean(1)); // true
console.log("Kết quả sau khi chuyển đổi: ", Boolean(1)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean("")); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(null)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(undefined)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(NaN)); // false
console.log("Kết quả sau khi chuyển đổi: ", Boolean(false)); // false

// Đối tượng Math
console.log("PI: ", Math.PI);
console.log("Số random: ", Math.random()); // 0 -> 1
console.log("Làm tròn trên: ", Math.ceil(2.1)); // 3
console.log("Làm tròn dưới: ", Math.floor(2.9)); // 2
console.log("Làm tròn khi thập phân >= 5: ", Math.ceil(2.1)); // 3













