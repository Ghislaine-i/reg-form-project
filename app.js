document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");

    const firstName = document.getElementById("firstName");
    const middleName = document.getElementById("middleName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const dateOfBirth = document.getElementById("dateOfBirth");

    const firstNameError = document.getElementById("firstNameError");
    const middleNameError = document.getElementById("middleNameError");
    const lastNameError = document.getElementById("lastNameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const dateOfBirthError = document.getElementById("dateOfBirthError");g
    // Helper: remove everything except letters and lower-case the result
    function sanitizeLettersOnly(str) {
        return str.trim().toLowerCase().replace(/[^a-z]/g, "");
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        // Reset old errors & classes
        [firstNameError, middleNameError, lastNameError, emailError, passwordError].forEach(err => err.textContent = "");
        [firstName, middleName, lastName, email, password].forEach(input => input.classList.remove("error", "success"));

        // Name validation (letters only)
        const namePattern = /^[A-Za-z]+$/;

        if (!namePattern.test(firstName.value.trim())) {
            firstNameError.textContent = "First name must contain only letters.";
            firstName.classList.add("error");
            valid = false;
        } else {
            firstName.classList.add("success");
        }

        if (middleName.value.trim() !== "" && !namePattern.test(middleName.value.trim())) {
            middleNameError.textContent = "Middle name must contain only letters.";
            middleName.classList.add("error");
            valid = false;
        } else if (middleName.value.trim() !== "") {
            middleName.classList.add("success");
        }

        if (!namePattern.test(lastName.value.trim())) {
            lastNameError.textContent = "Last name must contain only letters.";
            lastName.classList.add("error");
            valid = false;
        } else {
            lastName.classList.add("success");
        }

        // --- Improved Email validation: f.lastname@domain ---
        const firstInitial = sanitizeLettersOnly(firstName.value).charAt(0) || "";
        const sanitizedLast = sanitizeLettersOnly(lastName.value);
        const emailValue = email.value.trim().toLowerCase();

        // Regex pattern: must match f.lastname@anydomain
        const emailPattern = new RegExp(`^${firstInitial}\\.${sanitizedLast}@[a-z0-9.-]+\\.[a-z]{2,}$`);

        if (!firstInitial || !sanitizedLast) {
            emailError.textContent = "Enter valid first and last name before email.";
            email.classList.add("error");
            valid = false;
        } else if (!emailPattern.test(emailValue)) {
            emailError.textContent = "Email must follow the format: f.lastname@domain.com";
            email.classList.add("error");
            valid = false;
        } else {
            email.classList.add("success");
        }

        // Password validation
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{12,}$/;
        if (!passwordPattern.test(password.value.trim())) {
            passwordError.textContent =
                "Password must have uppercase, lowercase, number, special char, and at least 12 characters.";
            password.classList.add("error");
            valid = false;
        } else {
            password.classList.add("success");
        }

        // Final alert after showing issues
        setTimeout(() => {
            if (valid) {
                alert("✅ Account created successfully!");
                form.reset();
                [firstName, middleName, lastName, email, password].forEach(input => input.classList.remove("success"));
            } else {
                alert("❌ Account not created. Please fix the errors shown.");
            }
        }, 100);
    });
});
