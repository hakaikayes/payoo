// Login Button Functionality
document.getElementById("loginButton")
    .addEventListener("click", function (e) {
        e.preventDefault()
        const mobileNumber = 01795595656
        const pinNumber = 1029
        const mobileNumberValue = document.getElementById("mobile-number").value
        const mobileNumberValueConverted = parseInt(mobileNumberValue)
        const pinNumberValue = document.getElementById("pin-number").value
        const pinNumberValueConverted = parseInt(pinNumberValue)

        if (mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber) {
            window.location.href = "./home.html"
        }
        else {
            alert("Chor Chor Salarputre dhor")
        }

    })