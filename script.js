function checkAnswers() {
    const xorKey = "FLOPPY";
    const decodeAnswer = (encodedAnswer) => {
        const bytes = encodedAnswer.match(/.{2}/g) ?? [];
        return bytes.map((byte, index) => {
            const decodedChar = parseInt(byte, 16) ^ xorKey.charCodeAt(index % xorKey.length);
            return String.fromCharCode(decodedChar);
        }).join("");
    };

    const acceptedAnswers = [
        new Set(["253e2a313d7925242a35233c", "35232924703a2e292a2335"].map(decodeAnswer)),
        new Set(["352939353e", "71"].map(decodeAnswer)),
        new Set(["20233a22", "72"].map(decodeAnswer)),
        new Set(["323b20", "74"].map(decodeAnswer)),
        new Set(["212d352a31372f2b2e"].map(decodeAnswer)),
        new Set(["2722243924"].map(decodeAnswer))
    ];

    const form = document.querySelector("#challenge-form");
    const feedback = document.querySelector("#answer-feedback");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const inputs = [...form.querySelectorAll("input")];
        let allCorrect = true;
        let firstIncorrectInput;

        inputs.forEach((input, index) => {
            const answer = input.value.trim().toLowerCase();
            const isCorrect = acceptedAnswers[index].has(answer);

            input.classList.toggle("is-correct", isCorrect);
            input.classList.toggle("is-incorrect", !isCorrect);
            input.setAttribute("aria-invalid", String(!isCorrect));

            if (!isCorrect) {
                allCorrect = false;
                firstIncorrectInput ??= input;
            }
        });

        if (allCorrect) {
            window.location.assign("success.html");
            return;
        }

        feedback.textContent = "Some answers are incorrect - try again!";
        firstIncorrectInput.focus();
    });
}

checkAnswers();