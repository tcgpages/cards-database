import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "マリル" },
	illustrator: "MARINA Chikazawa",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "しっぽの先に つまった 脂は 水に 浮くので どんな 流れの 激しい 川でも おぼれない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761033 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [183],
}

export default card
