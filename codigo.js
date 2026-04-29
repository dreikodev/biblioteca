function login(){

  let usuario = document.getElementById("user").value;
  let clave = document.getElementById("pass").value;
  let msg = document.getElementById("msg");

  if(usuario === "admin" && clave === "123"){
      window.location.href = "admin/admin.html";
  }
  else if(usuario === "user" && clave === "123"){
      window.location.href = "usuario/user.html";
  }
  else{
      msg.innerText = "Usuario o contraseña incorrecta";
  }

}