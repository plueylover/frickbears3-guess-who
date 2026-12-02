
const BASE_NORMAL = "./assets/tile base/sTileBase_0.png";
const BASE_CLICKED = "./assets/tile base/sTileBase_1.png";
const CLICK_SOUND = new Audio("./assets/sound/sfxClick.ogg");
const UNCLICK_SOUND = new Audio("./assets/sound/sfxBump.ogg");


// char list jesus CHRIST...
const characters = [
    {
        name: "Freddy",
        normal: "./assets/char/sTile_Freddy_0.png",
        grey: "./assets/char/sTile_Freddy_1.png"
    },
    {
        name: "Bonnie",
        normal: "./assets/char/sTile_Bonnie_0.png",
        grey: "./assets/char/sTile_Bonnie_1.png"
    },
    {
        name: "Chica",
        normal: "./assets/char/sTile_Chica_0.png",
        grey: "./assets/char/sTile_Chica_1.png"
    },
    {
        name: "Foxy",
        normal: "./assets/char/sTile_Foxy_0.png",
        grey: "./assets/char/sTile_Foxy_1.png"
    },
    {
        name: "Golden Freddy",
        normal: "./assets/char/sTile_GoldenFreddy_0.png",
        grey: "./assets/char/sTile_GoldenFreddy_1.png"
    },
    {
        name: "Endoskeleton",
        normal: "./assets/char/sTile_Endoskeleton_0.png",
        grey: "./assets/char/sTile_Endoskeleton_1.png"
    },
     {
        name: "Withered Freddy",
        normal: "./assets/char/sTile_WitheredFreddy_0.png",
        grey: "./assets/char/sTile_WitheredFreddy_1.png"
    },
    {
        name: "Withered Bonnie",
        normal: "./assets/char/sTile_WitheredBonnie_0.png",
        grey: "./assets/char/sTile_WitheredBonnie_1.png"
    },
    {
        name: "Withered Chica",
        normal: "./assets/char/sTile_WitheredChica_0.png",
        grey: "./assets/char/sTile_WitheredChica_1.png"
    },
    {
        name: "Withered Foxy",
        normal: "./assets/char/sTile_WitheredFoxy_0.png",
        grey: "./assets/char/sTile_WitheredFoxy_1.png"
    },
    {
        name: "Toy Freddy",
        normal: "./assets/char/sTile_ToyFreddy_0.png",
        grey: "./assets/char/sTile_ToyFreddy_1.png"
    },
    {
        name: "Toy Bonnie",
        normal: "./assets/char/sTile_ToyBonnie_0.png",
        grey: "./assets/char/sTile_ToyBonnie_1.png"
    },
    {
        name: "Toy Chica",
        normal: "./assets/char/sTile_ToyChica_0.png",
        grey: "./assets/char/sTile_ToyChica_1.png"
    },
    {
        name: "Mangle",
        normal: "./assets/char/sTile_Mangle_0.png",
        grey: "./assets/char/sTile_Mangle_1.png"
    },
    {
        name: "Marionette",
        normal: "./assets/char/sTile_Marionette_0.png",
        grey: "./assets/char/sTile_Marionette_1.png"
    },
    {
        name: "BB",
        normal: "./assets/char/sTile_BB_0.png",
        grey: "./assets/char/sTile_BB_1.png"
    },
    {
        name: "JJ",
        normal: "./assets/char/sTile_JJ_0.png",
        grey: "./assets/char/sTile_JJ_1.png"
    },
    {
        name: "Shadow Freddy",
        normal: "./assets/char/sTile_ShadowFreddy_0.png",
        grey: "./assets/char/sTile_ShadowFreddy_1.png"
    },
    {
        name: "RWQFSFASXC",
        normal: "./assets/char/sTile_RWQFSFASXC_0.png",
        grey: "./assets/char/sTile_RWQFSFASXC_1.png"
    },
    {
        name: "The Phantoms",
        normal: "./assets/char/sTile_Phantoms_0.png",
        grey: "./assets/char/sTile_Phantoms_1.png"
    },
    {
        name: "Springtrap",
        normal: "./assets/char/sTile_Springtrap_0.png",
        grey: "./assets/char/sTile_Springtrap_1.png"
    },
    {
        name: "Plushtrap",
        normal: "./assets/char/sTile_Plushtrap_0.png",
        grey: "./assets/char/sTile_Plushtrap_1.png"
    },
    {
        name: "Nightmare Fredbear",
        normal: "./assets/char/sTile_NightmareFredbear_0.png",
        grey: "./assets/char/sTile_NightmareFredbear_1.png"
    },
        {
        name: "Jack-O-Bonnie",
        normal: "./assets/char/sTile_JackOBonnie_0.png",
        grey: "./assets/char/sTile_JackOBonnie_1.png"
    },
        {
        name: "Jack-O-Chica",
        normal: "./assets/char/sTile_JackOChica_0.png",
        grey: "./assets/char/sTile_JackOChica_1.png"
    },
        {
        name: "Nightmare Mangle",
        normal: "./assets/char/sTile_NightmareMangle_0.png",
        grey: "./assets/char/sTile_NightmareMangle_1.png"
    },
        {
        name: "Nightmare BB",
        normal: "./assets/char/sTile_NightmareBB_0.png",
        grey: "./assets/char/sTile_NightmareBB_1.png"
    },
        {
        name: "Nightmarionne",
        normal: "./assets/char/sTile_Nightmarionne_0.png",
        grey: "./assets/char/sTile_Nightmarionne_1.png"
    },
        {
        name: "Security",
        normal: "./assets/char/sTile_Security_0.png",
        grey: "./assets/char/sTile_Security_1.png"
    },
        {
        name: "Endoplush",
        normal: "./assets/char/sTile_Endoplush_0.png",
        grey: "./assets/char/sTile_Endoplush_1.png"
    },
            {
        name: "Deedee",
        normal: "./assets/char/sTile_Deedee_0.png",
        grey: "./assets/char/sTile_Deedee_1.png"
    },
        {
        name: "Lolbit",
        normal: "./assets/char/sTile_Lolbit_0.png",
        grey: "./assets/char/sTile_Lolbit_1.png"
    },
        {
        name: "Foxy.EXE",
        normal: "./assets/char/sTile_FoxyEXE_0.png",
        grey: "./assets/char/sTile_FoxyEXE_1.png"
    },
        {
        name: "Chica's Magic Rainbow",
        normal: "./assets/char/sTile_ChicasMagicRainbow_0.png",
        grey: "./assets/char/sTile_ChicasMagicRainbow_1.png"
    },
        {
        name: "Circus Baby",
        normal: "./assets/char/sTile_CircusBaby_0.png",
        grey: "./assets/char/sTile_CircusBaby_1.png"
    },
        {
        name: "Funtime Freddy",
        normal: "./assets/char/sTile_FuntimeFreddy_0.png",
        grey: "./assets/char/sTile_FuntimeFreddy_1.png"
    },
        {
        name: "Funtime Foxy",
        normal: "./assets/char/sTile_FuntimeFoxy_0.png",
        grey: "./assets/char/sTile_FuntimeFoxy_1.png"
    },
        {
        name: "Ballora",
        normal: "./assets/char/sTile_Ballora_0.png",
        grey: "./assets/char/sTile_Ballora_1.png"
    },
        {
        name: "Ennard",
        normal: "./assets/char/sTile_Ennard_0.png",
        grey: "./assets/char/sTile_Ennard_1.png"
    },
        {
        name: "Vlad & Clara",
        normal: "./assets/char/sTile_VladClara_0.png",
        grey: "./assets/char/sTile_VladClara_1.png"
    },
        {
        name: "Yenndo",
        normal: "./assets/char/sTile_Yenndo_0.png",
        grey: "./assets/char/sTile_Yenndo_1.png"
    },
        {
        name: "Bonnet",
        normal: "./assets/char/sTile_Bonnet_0.png",
        grey: "./assets/char/sTile_Bonnet_1.png"
    },
        {
        name: "Electrobab",
        normal: "./assets/char/sTile_Electrobab_0.png",
        grey: "./assets/char/sTile_Electrobab_1.png"
    },
        {
        name: "Helpy",
        normal: "./assets/char/sTile_Helpy_0.png",
        grey: "./assets/char/sTile_Helpy_1.png"
    },
            {
        name: "Molten Freddy",
        normal: "./assets/char/sTile_MoltenFreddy_0.png",
        grey: "./assets/char/sTile_MoltenFreddy_1.png"
    },
        {
        name: "Scraptrap",
        normal: "./assets/char/sTile_Scraptrap_0.png",
        grey: "./assets/char/sTile_Scraptrap_1.png"
    },
        {
        name: "Scrap Baby",
        normal: "./assets/char/sTile_ScrapBaby_0.png",
        grey: "./assets/char/sTile_ScrapBaby_1.png"
    },
        {
        name: "Lefty",
        normal: "./assets/char/sTile_Lefty_0.png",
        grey: "./assets/char/sTile_Lefty_1.png"
    },
        {
        name: "Trash Gang",
        normal: "./assets/char/sTile_TrashGang_0.png",
        grey: "./assets/char/sTile_TrashGang_1.png"
    },
        {
        name: "Mr. Hugs",
        normal: "./assets/char/sTile_MrHugs_0.png",
        grey: "./assets/char/sTile_MrHugs_1.png"
    },
        {
        name: "Happy Frog",
        normal: "./assets/char/sTile_HappyFrog_0.png",
        grey: "./assets/char/sTile_HappyFrog_1.png"
    },
        {
        name: "Mr. Hippo",
        normal: "./assets/char/sTile_MrHippo_0.png",
        grey: "./assets/char/sTile_MrHippo_1.png"
    },
        {
        name: "Pigpatch",
        normal: "./assets/char/sTile_Pigpatch_0.png",
        grey: "./assets/char/sTile_Pigpatch_1.png"
    },
        {
        name: "Nedd Bear",
        normal: "./assets/char/sTile_NeddBear_0.png",
        grey: "./assets/char/sTile_NeddBear_1.png"
    },
        {
        name: "Orville",
        normal: "./assets/char/sTile_Orville_0.png",
        grey: "./assets/char/sTile_Orville_1.png"
    },
        {
        name: "Music Man",
        normal: "./assets/char/sTile_MusicMan_0.png",
        grey: "./assets/char/sTile_MusicMan_1.png"
    },
        {
        name: "Malhare",
        normal: "./assets/char/sTile_Malhare_0.png",
        grey: "./assets/char/sTile_Malhare_1.png"
    },
        {
        name: "Dreadbear",
        normal: "./assets/char/sTile_Dreadbear_0.png",
        grey: "./assets/char/sTile_Dreadbear_1.png"
    },
        {
        name: "Grimm Foxy",
        normal: "./assets/char/sTile_GrimmFoxy_0.png",
        grey: "./assets/char/sTile_GrimmFoxy_1.png"
    },
            {
        name: "LolzHax",
        normal: "./assets/char/sTile_LolzHax_0.png",
        grey: "./assets/char/sTile_LolzHax_1.png"
    },
            {
        name: "Freddy Frostbear",
        normal: "./assets/char/sTile_FreddyFrostbear_0.png",
        grey: "./assets/char/sTile_FreddyFrostbear_1.png"
    },
            {
        name: "GlamrockFreddy",
        normal: "./assets/char/sTile_GlamrockFreddy_0.png",
        grey: "./assets/char/sTile_GlamrockFreddy_1.png"
    },
            {
        name: "Roxy",
        normal: "./assets/char/sTile_Roxy_0.png",
        grey: "./assets/char/sTile_Roxy_1.png"
    },
            {
        name: "Monty",
        normal: "./assets/char/sTile_Monty_0.png",
        grey: "./assets/char/sTile_Monty_1.png"
    },
            {
        name: "GlamrockChica",
        normal: "./assets/char/sTile_GlamrockChica_0.png",
        grey: "./assets/char/sTile_GlamrockChica_1.png"
    },
            {
        name: "Sun & Moon",
        normal: "./assets/char/sTile_SunMoon_0.png",
        grey: "./assets/char/sTile_SunMoon_1.png"
    },
            {
        name: "DJ Music Man",
        normal: "./assets/char/sTile_DJMusicMan_0.png",
        grey: "./assets/char/sTile_DJMusicMan_1.png"
    },
            {
        name: "M.X.E.S.",
        normal: "./assets/char/sTile_MXES_0.png",
        grey: "./assets/char/sTile_MXES_1.png"
    },
            {
        name: "Mimic",
        normal: "./assets/char/sTile_Mimic_0.png",
        grey: "./assets/char/sTile_Mimic_1.png"
    },
            {
        name: "Jackie",
        normal: "./assets/char/sTile_Jackie_0.png",
        grey: "./assets/char/sTile_Jackie_1.png"
    },
            {
        name: "Big Top",
        normal: "./assets/char/sTile_BigTop_0.png",
        grey: "./assets/char/sTile_BigTop_1.png"
    },
            {
        name: "Captain Cobalt",
        normal: "./assets/char/sTile_CaptainCobalt_0.png",
        grey: "./assets/char/sTile_CaptainCobalt_1.png"
    },
            {
        name: "White Tiger",
        normal: "./assets/char/sTile_WhiteTiger_0.png",
        grey: "./assets/char/sTile_WhiteTiger_1.png"
    },
            {
        name: "Sleepy Moon",
        normal: "./assets/char/sTile_SleepyMoon_0.png",
        grey: "./assets/char/sTile_SleepyMoon_1.png"
    },
            {
        name: "Twisted Wolf",
        normal: "./assets/char/sTile_TwistedWolf_0.png",
        grey: "./assets/char/sTile_TwistedWolf_1.png"
    },
            {
        name: "Very Informative Pig",
        normal: "./assets/char/sTile_VIP_0.png",
        grey: "./assets/char/sTile_VIP_1.png"
    },
            {
        name: "Ralph",
        normal: "./assets/char/sTile_Ralph_0.png",
        grey: "./assets/char/sTile_Ralph_1.png"
    },
            {
        name: "Spring-Bonnie?",
        normal: "./assets/char/sTile_SpringBonnie_0.png",
        grey: "./assets/char/sTile_SpringBonnie_1.png"
    },
            {
        name: "The Reagent",
        normal: "./assets/char/sTile_Reagent_0.png",
        grey: "./assets/char/sTile_Reagent_1.png"
    },
            {
        name: "Sparky",
        normal: "./assets/char/sTile_Sparky_0.png",
        grey: "./assets/char/sTile_Sparky_1.png"
    },
            {
        name: "Doofas",
        normal: "./assets/char/sTile_Doofas_0.png",
        grey: "./assets/char/sTile_Doofas_1.png"
    },
            {
        name: "Coffee",
        normal: "./assets/char/sTile_Coffee_0.png",
        grey: "./assets/char/sTile_Coffee_1.png"
    },
            {
        name: "Animdude",
        normal: "./assets/char/sTile_Animdude_0.png",
        grey: "./assets/char/sTile_Animdude_1.png"
    },
            {
        name: "Chipper",
        normal: "./assets/char/sTile_Chipper_0.png",
        grey: "./assets/char/sTile_Chipper_1.png"
    },
            {
        name: "Candy",
        normal: "./assets/char/sTile_Candy_0.png",
        grey: "./assets/char/sTile_Candy_1.png"
    },
            {
        name: "Blank",
        normal: "./assets/char/sTile_Blank_0.png",
        grey: "./assets/char/sTile_Blank_1.png"
    },
            {
        name: "Ignited Freddy",
        normal: "./assets/char/sTile_IgnitedFreddy_0.png",
        grey: "./assets/char/sTile_IgnitedFreddy_1.png"
    },
            {
        name: "Popgoes",
        normal: "./assets/char/sTile_Popgoes_0.png",
        grey: "./assets/char/sTile_Popgoes_1.png"
    },
            {
        name: "Archie",
        normal: "./assets/char/sTile_Archie_0.png",
        grey: "./assets/char/sTile_Archie_1.png"
    },
            {
        name: "Bon",
        normal: "./assets/char/sTile_Bon_0.png",
        grey: "./assets/char/sTile_Bon_1.png"
    },
            {
        name: "Rodney",
        normal: "./assets/char/sTile_Rodney_0.png",
        grey: "./assets/char/sTile_Rodney_1.png"
    },

];

// character board
const grid = document.getElementById("character-grid");
const resetButton = document.getElementById("reset-button");
const notesButton = document.getElementById("notes-button");
const hoverDisplay = document.getElementById("hover-display");
const notesScreen = document.getElementById("notes-screen");
const notesTextArea = document.getElementById("notes-textarea");
const closeNotesButton = document.getElementById("close-notes");

notesTextArea.value = localStorage.getItem("fb3-notes") || "";

characters.forEach(character => {

    //  tile button
    const tile = document.createElement("button");
    tile.classList.add("character-tile");

    //  base image
    const base = document.createElement("img");
    base.classList.add("tile-base");
    base.src = BASE_NORMAL;

    //  character image
    const portrait = document.createElement("img");
    portrait.classList.add("character-image");
    portrait.src = character.normal;
    portrait.alt = character.name;
 
    tile.dataset.eliminated = "false";

    // CLICKING 
    tile.addEventListener("click", () => {

        const eliminated = tile.dataset.eliminated === "true";

        if (eliminated) {
            // unclick 
            portrait.src = character.normal;
            base.src = BASE_NORMAL;
            tile.dataset.eliminated = "false";
            const cloneUNCLICK = UNCLICK_SOUND.cloneNode();
            cloneUNCLICK.volume = 0.25;
            cloneUNCLICK.play();

        } else {
            // eliminate 
            portrait.src = character.grey;
            base.src = BASE_CLICKED;
            tile.dataset.eliminated = "true";
            const cloneCLICK = CLICK_SOUND.cloneNode();
            cloneCLICK.volume = 0.25;
            cloneCLICK.play();
        }

    });

    // put images inside tile
    tile.appendChild(base);
    tile.appendChild(portrait);

    // add tile to board
    grid.appendChild(tile);

    // character name when hovering
    tile.addEventListener("mouseenter", () => {
    hoverDisplay.textContent = character.name;
    });

});

// RESET ELIMINATED
resetButton.addEventListener("click", () => {

    const cloneCLICK = CLICK_SOUND.cloneNode();
    cloneCLICK.volume = 0.25;
    cloneCLICK.play();

    const tiles = document.querySelectorAll(".character-tile");
    tiles.forEach(tile => {

        const portrait = tile.querySelector(".character-image");
        const base = tile.querySelector(".tile-base");

        const character = characters.find(c => c.name === portrait.alt);

        portrait.src = character.normal;
        base.src = BASE_NORMAL;

        tile.dataset.eliminated = "false";

    });

});

// NOTES (WIP)
notesButton.addEventListener("click", () => {

    const cloneCLICK = CLICK_SOUND.cloneNode();
    cloneCLICK.volume = 0.25;
    cloneCLICK.play();

    notesScreen.classList.remove("hidden");

});

closeNotesButton.addEventListener("click", () => {

    const cloneUNCLICK = UNCLICK_SOUND.cloneNode();
    cloneUNCLICK.volume = 0.25;
    cloneUNCLICK.play();

    notesScreen.classList.add("hidden");

});

notesTextArea.addEventListener("input", () => {

    localStorage.setItem("fb3-notes", notesTextarea.value);

});