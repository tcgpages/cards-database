import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "グラードン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マッドショット" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613605,
				cardmarket: 571014,
			},
		},
	],
	rarity: "Promo",
	dexId: [383],
}

export default card
