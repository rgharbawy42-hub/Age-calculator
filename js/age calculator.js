       /*  حل اخر
       function calculateAge() {
            const birthYear = document.getElementById("birthYear").value;
            const currentYear = new Date().getFullYear();
            const age = currentYear - birthYear;
            document.getElementById("result").innerHTML = "You are " + age + " years old.";
        }*/

      let BirthyearInput = document.getElementById("birthYear");
      let Button = document.getElementById("calculateButton");
      let Result = document.getElementById("result");
      Button.addEventListener("click", function() {
            let Birthyear = BirthyearInput.value;
            let age = 2026 - Birthyear;
            Result.textContent = "You are " + age + " years old.";
        });
        console.log("Hello, World!");