if (!localStorage.getItem("init")) {
    localStorage.setItem("init", false);
}

let runOnboarding = () => {
    let welcome = document.createElement("div");
    welcome.innerHTML = "Welcome!";
    welcome.classList.add("welcome");
    document.body.appendChild(welcome);
    welcome.classList.add("fadein");
    welcome.style.animationPlayState = "running";

    setTimeout(() => {
        let maindiv = document.createElement("div");
        let qna = document.createElement("div");
        let qLabel = document.createElement("label");
        let input = document.createElement("input");
        input.class = "onboard-input";
        input.id = "#time";
        qLabel.innerText = "How much time do you want to spend productively?";

        welcome.append(maindiv);
        maindiv.classList.add("fadein");
        maindiv.style.animationPlayState = "running";
    }, 1000)

    welcome.innerHTML = "Great!";
}

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("init")) {
        setTimeout(runOnboarding(), 5000);
    }
})