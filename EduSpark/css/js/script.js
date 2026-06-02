function sendMessage(){


    var name =
    document.getElementById("name").value;


    var email =
    document.getElementById("email").value;


    var message =
    document.getElementById("message").value;



    if(
        name=="" ||
        email=="" ||
        message==""
    ){

        document.getElementById("result").innerText =
        "Please fill all fields";

        return;
    }



    document.getElementById("result").innerText =
    "Message sent successfully!";
}