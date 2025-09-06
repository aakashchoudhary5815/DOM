const vaidehi = {
    id: 1,
    name: 'Vaidehi',
    followersCount: 10,
    followers: ['A', 'B', 'C', 'D'],
}

const XYZ = {
    id: 2,
    name: 'XYZ',
    followersCount: 11,
    followers: ['P', 'Q', 'R', 'S'],
}

const userName = document.getElementById("name");
const submitBtn = document.getElementById('submit');
const dataContainer = document.getElementById("data");

submitBtn.addEventListener("click", () => {
    dataContainer.innerHTML = '';
    if(userName.value.toLowerCase() === "vaidehi") {
        dataContainer.innerHTML = `<p>${vaidehi?.name}</p> <p>${vaidehi?.followersCount}</p> <p>${vaidehi?.followers}</p>`
    } else if (userName.value.toLowerCase() === "xyz") {
        dataContainer.innerHTML = `<p>${XYZ?.name}</p> <p>${XYZ?.followersCount}</p> <p>${XYZ?.followers}</p>`
    } else {
        dataContainer.innerHTML = `<p>Your user name is not found!! ${count}</p>`
    } // Jaruri nhii h, but best practice h. Edge case handle
})
console.log("Name", userName);

// To do list
// div -> input & button & ul -> on click of submitBtn, li -> value(input) -> li append ul

// appendChild, innerText, value, removeChild, loops (for loop)

// getElementbyClassName, querySelector, querySelectorAll, style manipulation