document.addEventListener('DOMContentLoaded', function() {
    const ageForm = document.getElementById('ageForm');
    const dateOfBirth = document.getElementById('dateOfBirth');
    const dateError = document.getElementById('dateError');
    const resultContainer = document.getElementById('result');
    const resetBtn = document.getElementById('resetBtn');
    const yearsElement = document.getElementById('years');
    const monthsElement = document.getElementById('months');
    const daysElement = document.getElementById('days');

    // Set max date to today
    const today = new Date();
    const maxDate = today.toISOString().split('T')[0];
    dateOfBirth.setAttribute('max', maxDate);

    ageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const birthDateValue = dateOfBirth.value;
        
        // Input validation
        if (!birthDateValue) {
            dateOfBirth.classList.add('is-invalid');
            dateError.textContent = 'Please enter your date of birth';
            return;
        }

        const birthDate = new Date(birthDateValue);
        const currentDate = new Date();

        // Validate that birth date is not in the future
        if (birthDate > currentDate) {
            dateOfBirth.classList.add('is-invalid');
            dateError.textContent = 'Date of birth cannot be in the future';
            resultContainer.style.display = 'none';
            return;
        }

        // Remove error styling if valid
        dateOfBirth.classList.remove('is-invalid');

        // Calculate age
        const age = calculateAge(birthDate, currentDate);

        // Display result
        yearsElement.textContent = age.years;
        monthsElement.textContent = age.months;
        daysElement.textContent = age.days;
        resultContainer.style.display = 'block';
    });

    resetBtn.addEventListener('click', function() {
        ageForm.reset();
        dateOfBirth.classList.remove('is-invalid');
        resultContainer.style.display = 'none';
        yearsElement.textContent = '0';
        monthsElement.textContent = '0';
        daysElement.textContent = '0';
    });

    // Remove error styling when user starts typing
    dateOfBirth.addEventListener('input', function() {
        if (this.value) {
            this.classList.remove('is-invalid');
        }
    });

    function calculateAge(birthDate, currentDate) {
        let years = currentDate.getFullYear() - birthDate.getFullYear();
        let months = currentDate.getMonth() - birthDate.getMonth();
        let days = currentDate.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            // Get the number of days in the previous month
            const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            days += previousMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        return {
            years: years,
            months: months,
            days: days
        };
    }
});
