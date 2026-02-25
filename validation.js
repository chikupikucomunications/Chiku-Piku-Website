const validate = {
    isPhone: (val) => /^[6-9]\d{9}$/.test(val),
    isAadhaar: (val) => /^\d{12}$/.test(val),
    
    checkForm: function(id) {
        const input = document.getElementById(id);
        if (id === 'phone' && !this.isPhone(input.value)) {
            input.style.borderColor = "red";
            return false;
        }
        input.style.borderColor = "green";
        return true;
    }
};