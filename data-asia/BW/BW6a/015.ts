import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "マリル" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "脂が 詰まっている しっぽが 浮き袋の 代わりと なるので 流れの 速い 川も 平気。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568553,
				tcgplayer: 601560,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568553,
				tcgplayer: 601560,
			},
		},
	],
	rarity: "Common",
	dexId: [183],
}

export default card
