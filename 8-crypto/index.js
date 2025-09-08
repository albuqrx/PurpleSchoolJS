let password = "password";

function crypto(pass) {
    if (pass.length < 4) return "Пароль слишком короткий!";

    let cryptoPass = "";

    let array = pass.split("");
    console.log(array);

    for (let i = 0; i < array.length / 2; i++) {
        const element = array[i];
        array[i] = array.at(-1 - i);
        array[array.length - 1 - i] = element;
    }

    console.log(array);

    cryptoPass = array.join("");
    console.log(cryptoPass);


}

crypto(password);