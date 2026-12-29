import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のシザリガー" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 80,
	types: ["Water", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "アクア団のヘイガニ" },

	attacks: [
		{
			name: { ja: "アクアリバース" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "ディープインパクト" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784238,
				tcgplayer: 612842,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784238,
				tcgplayer: 612842,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [342],
}

export default card
