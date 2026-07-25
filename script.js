// =============================
// PASSWORD
// =============================

function checkPassword() {

    const password = document.getElementById("password").value;

    if (password === "2607") {

        document.getElementById("passwordPage").style.display = "none";
        document.getElementById("mainPage").style.display = "block";

    } else {

        document.getElementById("error").innerHTML =
        "❌ Wrong Password";

    }

}

// =============================
// GIFT
// =============================

function openGift() {

    document.getElementById("letter").classList.remove("hidden");

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

}

// =============================
// LETTER → GALLERY
// =============================

function showGallery() {

    document.getElementById("gallery").classList.remove("hidden");

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });

}

// =============================
// GALLERY → JOURNEY
// =============================

function showJourney() {

    document.getElementById("journey").classList.remove("hidden");

    document.getElementById("journey").scrollIntoView({
        behavior: "smooth"
    });

}

// =============================
// JOURNEY → CHATS
// =============================

function showChats() {

    document.getElementById("chats").classList.remove("hidden");

    document.getElementById("chats").scrollIntoView({
        behavior: "smooth"
    });

}

// =============================
// CHATS → REASONS
// =============================

function showReasons() {

    document.getElementById("reasons").classList.remove("hidden");

    document.getElementById("reasons").scrollIntoView({
        behavior: "smooth"
    });

}

// =============================
// REASONS → FINAL
// =============================

function showFinal() {

    document.getElementById("final").classList.remove("hidden");

    document.getElementById("final").scrollIntoView({
        behavior: "smooth"
    });

}