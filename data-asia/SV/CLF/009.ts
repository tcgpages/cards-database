import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },

	attacks: [
		{
			name: { ja: "れんぞくひっかき" },
			damage: "30×",
			cost: ["Colorless"],
		},
		{
			name: { ja: "すなじごく" },
			damage: 90,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743173,
				tcgplayer: 591951,
			},
		},
	],
	rarity: "None",
	dexId: [28],
}

export default card
