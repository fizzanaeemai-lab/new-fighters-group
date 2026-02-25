let char1 = document.querySelector(".char1");
let char2 = document.querySelector(".char2");

let pos1 = 30;
let pos2 = 30;

window.onload = function () {
    alert(
        "GAME CONTROLS:\n\n" +
        "Character 1:\n" +
        "D = Move Right\nA = Move Left\nS = Shoot\n\n" +
        "Character 2:\n" +
        "Arrow Right = Move Right\nArrow Left = Move Left\nArrow Down = Shoot"
    );
};

document.addEventListener("keydown", function (e) {

    // Character 1 movement
    if (e.key === "d" || e.key === "D") {
        pos1 += 10;
        char1.style.left = pos1 + "px";
    }

    if (e.key === "a" || e.key === "A") {
        pos1 -= 10;
        char1.style.left = pos1 + "px";
    }

    // Character 2 movement
    if (e.key === "ArrowRight") {
        pos2 -= 10;
        char2.style.right = pos2 + "px";
    }

    if (e.key === "ArrowLeft") {
        pos2 += 10;
        char2.style.right = pos2 + "px";
    }

    // 🔫 Character 1 Shoot
    if (e.key === "s" || e.key === "S") {
        checkHit(char1, char2);
    }

    // 🔫 Character 2 Shoot
    if (e.key === "ArrowDown") {
        checkHit(char2, char1);
    }

});

function checkHit(shooter, target) {

    let shooterRect = shooter.getBoundingClientRect();
    let targetRect = target.getBoundingClientRect();

    // Simple collision detection
    if (
        shooterRect.right > targetRect.left &&
        shooterRect.left < targetRect.right
    ) {
        // FALL EFFECT
        target.style.transition = "0.5s";
        target.style.transform = "rotate(90deg)";
        target.style.bottom = "0px";

        setTimeout(() => {
            alert("💥 HIT! Player Down!");
        }, 300);
    }
}

document.addEventListener("keyup", function (e) {
    console.log("Key Released: " + e.key);
});