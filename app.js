let bank = 100;

const players = [
    { teamNumber: 1, emoji: "🏃‍♂️", skill: 10, name: "D'Marcus Williums" },
    { teamNumber: 1, emoji: "🤾‍♂️", skill: 30, name: "Tyroil Smoochie-Wallace" },
    { teamNumber: 1, emoji: "🏇", skill: 88, name: "Jackmerius Tacktheratrix" },
    { teamNumber: 1, emoji: "🏌️‍♀️", skill: 15, name: "Javaris Jamar Javarison-Lamar", },
    { teamNumber: 1, emoji: "🏋️‍♂️", skill: 77, name: "D'Pez Poopsie" },
    { teamNumber: 1, emoji: "🏌️‍♂️", skill: 21, name: "D'Jasper Probincrux III" },
    { teamNumber: 1, emoji: "🤾", skill: 5, name: "Leoz Maxwell Jilliumz" },
    { teamNumber: 1, emoji: "🏂", skill: 99, name: "Hingle McCringleberry" },
    { teamNumber: 1, emoji: "🧘‍♀️", skill: 50, name: "L'Carpetron Dookmarriot" },
    { teamNumber: 1, emoji: "🚶‍♀️", skill: 1, name: "Xmus Jaxon Flaxon-Waxon" },
    { teamNumber: 2, emoji: "🏋️‍♀️", skill: 61, name: "Saggitariutt Jefferspin" },
    { teamNumber: 2, emoji: "🤺", skill: 34, name: "Quatro Quatro" },
    { teamNumber: 2, emoji: "🏄", skill: 71, name: "X-Wing @Aliciousness" },
    { teamNumber: 2, emoji: "🧜‍♂️", skill: 76, name: "Bisquiteen Trisket" },
    { teamNumber: 2, emoji: "🤸", skill: 47, name: "Scoish Velociraptor Maloish", },
    { teamNumber: 2, emoji: "⛹️‍♀️", skill: 23, name: "Donkey Teeth" },
    { teamNumber: 2, emoji: "🕴️", skill: 58, name: "T.J. A.J. R.J. Backslashinfourth V", },
    { teamNumber: 2, emoji: "💃", skill: 99, name: "Firstname Lastname" },
    { teamNumber: 2, emoji: "🧍‍♂️", skill: 3, name: "Dan Smith" },
    { teamNumber: 2, emoji: "🐅", skill: 100, name: "Tiger" },
];

function drawTeam1() {
    const team1Container = document.getElementById("team1");
    let team1Content = "";

    //Step 1
    let team1 = players.filter((player) => player.teamNumber == 1);
    console.log(team1);

    //Step 2

    team1.forEach((player) => {
        console.log(player.emoji)
        team1Container.innerHTML += `<span title="${player.name}">${player.emoji}</span>`
    })

}

drawTeam1();


function drawTeam2() {
    const team2Container = document.getElementById("team2");
    let team2Content = "";

    //Step 1
    let team2 = players.filter((player) => player.teamNumber == 2);
    console.log(team2);


    //Step 2

    team2.forEach((player) => {
        console.log(player.emoji)
        team2Container.innerHTML += `<span title="${player.name}">${player.emoji}</span>`
    })

}



drawTeam2();


//Lab Item 2 

function betTeam1() {
    let team1Skill = 0;
    let team2Skill = 0;

    players.forEach((player) => {

        if (player.teamNumber == 1) { team1Skill += player.skill }// add each players skill to the appropriate variable
        else { team2Skill += player.skill }

    });

    console.log("⚽ team 1", team1Skill);
    console.log("🏈 team 2", team2Skill);
    //...

    if (team1Skill > team2Skill) { bank += 25, console.log("You won!") }
    else { bank -= 25, console.log("You lost!") }
    console.log(bank);

}

betTeam1()

function betTeam2() {
    let team1Skill = 0;
    let team2Skill = 0;

    players.forEach((player) => {

        if (player.teamNumber == 1) { team1Skill += player.skill }// add each players skill to the appropriate variable
        else { team2Skill += player.skill }

    });

    console.log("⚽ team 1", team1Skill);
    console.log("🏈 team 2", team2Skill);
    //...

    if (team2Skill > team1Skill) { bank += 25, console.log("You won!") }
    else { bank -= 25, console.log("You lost!") }
    console.log(bank);

}

betTeam2()
