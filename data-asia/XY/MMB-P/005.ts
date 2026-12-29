import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "シシコ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "強い 相手に 立ち向かうときほど たてがみが 高温になり 全身に 力が みなぎるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792404,
				tcgplayer: 606409,
			},
		},
	],
	rarity: "None",
	dexId: [667],
}

export default card
