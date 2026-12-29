import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Ligton",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire"],
		},
		{
			name: { ja: "フレイムサークル" },
			damage: 50,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744596,
				tcgplayer: 591913,
			},
		},
	],
	rarity: "None",
	dexId: [78],
}

export default card
