// Годинник
function showTime() {
    var time = new Date().toLocaleTimeString("uk-UA", {
        timeZone: "Europe/Kyiv"
    });
    document.getElementById("clock").textContent = time;
}

if (document.getElementById("clock")) {
    showTime();
    setInterval(showTime, 1000);
}

// Форма відгуку
var form = document.getElementById("feedback");

if (form) {
    var reviews = document.getElementById("reviews");
    var result = document.getElementById("result");
    var savedText = "";

    try {
        savedText = localStorage.getItem("reviewsText") || "";
    } catch (error) {
        savedText = "";
    }

    if (savedText != "") {
        reviews.textContent = savedText;
    }

    form.onsubmit = function(event) {
        event.preventDefault();

        var name = document.getElementById("name").value;
        var rating = document.getElementById("rating").value;
        var message = document.getElementById("message").value;

        savedText = savedText + name + " — " + rating + ": " + message + "\n";
        reviews.textContent = savedText;

        try {
            localStorage.setItem("reviewsText", savedText);
            result.textContent = "Дякую! Відгук збережено в цьому браузері.";
        } catch (error) {
            result.textContent = "Дякую! Відгук додано на сторінці.";
        }

        form.reset();
    };
}
