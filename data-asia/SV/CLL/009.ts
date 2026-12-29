import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "コッペパンチ" },
			damage: 40,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マッハボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744600,
				tcgplayer: 591917,
			},
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
