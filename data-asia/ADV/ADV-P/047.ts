import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire"],
		},
		{
			name: { ja: "ブレイズキック" },
			damage: "40+",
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
				tcgplayer: 613591,
				cardmarket: 571034,
			},
		},
	],
	rarity: "Promo",
	dexId: [257],
}

export default card
