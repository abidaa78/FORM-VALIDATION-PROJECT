document.getElementById("myForm").addEventListener(
    "submit", function(e) {
        e.preventDefault();

        //take values
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        let phone = document.getElementById("phone").value;


        //create error array
        let errors = [];

        //validation checks
        if(name.length <3){
            errors.push("Name must be at least 3 characters");
        }

        if(!email.includes("@")){
            errors.push("Email must contain @");
        }
        
        if(password.length <6){
            errors.push("Password must be at least 6 characters");
        }

        if(password !== confirmPassword){
            errors.push("Passwords do not match");
        }

        if(phone.length !== 11){
            errors.push("Phone number must be 11 digits");
        }

        //loop through errors
        if(errors.length >0){
            let message = "" ;

            for(let i=0; i< errors.length; i++){
                message += errors[i] + "\n" ;
            }
            
            alert(message);
        } else{
            alert("Form submitted successfully!");
        }

    }
);


























