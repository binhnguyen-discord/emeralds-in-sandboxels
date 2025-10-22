// made by @tom2020_0262 on dc
// emeralds mod
// not a fan of emeralds in minecraft but hey they look cool so why not
// start of my mod
if (enabledMods.includes("mods/emeralds.js")) return;
enabledMods.push("mods/emeralds.js");

// powders
elements.emerald = {
    color: ["#50c878", "#45b060"],
    behavior: behaviors.powder,
    category: "Emeralds",
    state: "powder",
    density: 1500,
};
// solids
elements.solid_emerald = {
    color: ["#60ff90", "#40c060", "#30a050"],
    behavior: behaviors.powder,
    category: "Emeralds",
    state: "solid",
    density: 1200,
    
};
// liquids
elements.molten_emerald = {
    color: ["#00ff66", "#00dd55", "#11cc44", "#22bb33", "#33aa22"],
    behavior: behaviors.liquid,
    category: "Emeralds",
    state: "liquid",
    density: 4500,
    viscosity: 4000,
    tempHigh: 4000,
    stateHigh: "plasma",
    tempLow: 1500,
    stateLow: "emerald",
    reactions: {
        water: { elem1: "obsidian", elem2: null },
    },
    tick: function(pixel) {
        if (!pixel.animTimer) pixel.animTimer = Math.floor(Math.random() * 10);
        pixel.animTimer++;
        if (pixel.animTimer % 3 === 0) {
            const emeraldGlow = ["#00ff66", "#33ff99", "#00cc55", "#11aa44", "#55ff99"];
            pixel.color = emeraldGlow[Math.floor(Math.random() * emeraldGlow.length)];
        }
        if (Math.random() < 0.01) {
            pixel.temp += 5;
        }
    },
    colorFn: function(pixel) {
        const shade = Math.floor(Math.random() * 15 - 7);
        return shiftColor(pixel.color, shade);
    },
    emissive: true,
    noMix: true,
};

console.log("i have stole the emeralds from the villgers pls dont tell them");
//end of my mod
// im gonna host this on github later