import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "グラードンex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "かきみだす" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613914,
				cardmarket: 570955,
			},
		},
	],
	rarity: "Promo",
	dexId: [383],
}

export default card
