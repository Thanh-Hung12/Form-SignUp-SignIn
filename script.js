const firstname = document.getElementById('firstname');
const email = document.getElementById('email-signup');
const password = document.getElementById('password-signup');
const repeatPassword = document.getElementById('repeat-password');
const inputGroup = document.querySelector('.signup__input-group');
if (firstname) {
    firstname.addEventListener('input', function () {
        firstname.parentElement.style.borderColor = '#2E2B41';
    });
}
if (email) {
    email.addEventListener('input', function () {
        email.parentElement.style.borderColor = '#2E2B41';
    });
}
if (password) {
    password.addEventListener('input', function () {
        password.parentElement.style.borderColor = '#2E2B41';
    });
}
if (repeatPassword) {
    repeatPassword.addEventListener('input', function () {
        repeatPassword.parentElement.style.borderColor = '#2E2B41';
    });
}



let users = JSON.parse(localStorage.getItem("users")) || [];
function saveUsers(user) {
    // users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
}
function generateId() {
    return Date.now().toString();
}


const signupForm = document.getElementById("signup-form");
if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // Lấy dữ liệu từ form
        let name = document.getElementById("firstname").value.trim();
        let email = document.getElementById("email-signup").value.trim();
        let pass = document.getElementById("password-signup").value.trim();
        let repeatPass = document.getElementById("repeat-password").value.trim();

        // Reset lỗi hiển thị cũ
        document.querySelectorAll("#signup-form div")
            .forEach((div) => div.classList.remove("incorrect"));
        document.getElementById("message-error").innerText = "";

        // Tạo danh sách lỗi
        let errors = [];

        // Kiểm tra dữ liệu nhập
        if (!name) {
            errors.push("Name is required");
            document.getElementById("firstname")
                .parentElement.classList.add("incorrect");

        }

        if (!email) {
            errors.push("Email is required");
            document.getElementById("email-signup")
                .parentElement.classList.add("incorrect");
        }

        if (!pass) {
            errors.push("Password is required");
            document.getElementById("password-signup")
                .parentElement.classList.add("incorrect");
        }
        if (pass !== repeatPass) {
            errors.push("Passwords do not match");
            document.getElementById("repeat-password")
                .parentElement.classList.add("incorrect");
        }


        // Nếu có lỗi thì hiện ra và dừng lại
        if (errors.length > 0) {
            document.getElementById("message-error").innerText = errors.join(". ");
            return;
        }
        console.log(users);
        // Kiểm tra email trùng
        let exists = users.find((u) => u.email === email);
        if (exists) {
            document.getElementById("message-error").innerText =
                "Email already registered!";
            return;
        }



        // let exists = users.find((u) => u.email === email);
        // if (exists) {
        //     document.getElementById("message-error").innerText =
        //         "Email already registered!";
        //     return;
        // }

        // Tạo user mới
        let newUser = {
            id: generateId(),
            name: name,
            email: email,
            pass: pass,
        };

        // 6. Lưu user mới
        users.push(newUser);
        saveUsers();
        // show alert success
        alert("Signup successful! Please login.");
        // Redirect to login page
        window.location.href = "login.html";
    });
}
// Reset form + redirect







document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    // Lấy dữ liệu từ form
    let email = document.getElementById("email-login").value.trim();
    let pass = document.getElementById("password-login").value.trim();


    // Reset lỗi hiển thị cũ
    document.querySelectorAll("#login-form div")
        .forEach((div) => div.classList.remove("incorrect"));
    document.getElementById("message-error-login").innerText = "";

    // Tạo danh sách lỗi
    let errors = [];

    // Kiểm tra dữ liệu nhập

    if (!email) {
        errors.push("Email is required");
        document.getElementById("email-login")
            .parentElement.classList.add("incorrect");
    }

    if (!pass) {
        errors.push("Password is required");
        document.getElementById("password-login")
            .parentElement.classList.add("incorrect");
    }

    // Nếu có lỗi thì hiện ra và dừng lại
    if (errors.length > 0) {
        document.getElementById("message-error-login").innerText = errors.join(". ");
        return;
    }

    // kieemr tra email tồn tại trong localstorage
    let exists = users.find((u) => u.email === email && u.pass === pass
    );
    if (!exists) {
        document.getElementById("message-error-login").innerText =
            "Invalid email or password!";
        return;
    }
    // show alert success
    alert("Login successful!");
    // khi login thành công form resest
    document.getElementById("login-form").reset();

    // Reset form + redirect
});