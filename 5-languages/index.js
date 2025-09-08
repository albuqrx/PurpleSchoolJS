const languageType = prompt("RU : EN : DE ?", "ru") ?? "ru";


switch(languageType.toLowerCase()) {
    case "ru": 
        console.log(`Приветствую!`);
        break;
    case "en":
        console.log(`Hello!`);
        break;
    case "de":
        console.log(`Gutten tag!`);
        break;
    default: 
        console.log(`Hello!`);
}