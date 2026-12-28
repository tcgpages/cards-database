import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "スピードスター" },
			damage: 50,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744630,
				tcgplayer: 591879,
			},
		},
	],
	rarity: "None",
	dexId: [121],
}

export default card
