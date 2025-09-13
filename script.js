function toggleMode() {
  const html = document.documentElement;
  html.classList.toggle("light");

  const avatarImg = document.getElementById("avatar-img");

  if (html.classList.contains("light")) {
    localStorage.setItem("theme", "light");
    avatarImg.src = "./Assets/avatar.png";
    avatarImg.alt = "Foto de perfil";
  } else {
    localStorage.setItem("theme", "dark");
    avatarImg.src = "./Assets/avatar-sunglasses.png";
    avatarImg.alt = "Foto de perfil com óculos de sol";
  }
}

const switchButton = document.getElementById("switch");
switchButton.addEventListener("click", toggleMode);

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  const avatarImg = document.getElementById("avatar-img");

  if (savedTheme === "light") {
    document.documentElement.classList.add("light");
    avatarImg.src = "./Assets/avatar.png";
    avatarImg.alt = "Foto de perfil";
  } else {
    document.documentElement.classList.remove("light");
    avatarImg.src = "./Assets/avatar-sunglasses.png";
    avatarImg.alt = "Foto de perfil com óculos de sol";
  }

  document.body.classList.add("loaded");
});
