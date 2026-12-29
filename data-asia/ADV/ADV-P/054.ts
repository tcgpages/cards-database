import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 30,
			cost: ["Fire"],
		},
		{
			name: { ja: "バーストインフェルノ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモン全員を、それぞれやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613595,
				cardmarket: 571041,
			},
		},
	],
	rarity: "Promo",
	dexId: [6],
}

export default card
