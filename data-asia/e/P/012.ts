import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },

	attacks: [
		{
			name: { ja: "やどりぎのたね" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "みだれうち" },
			damage: "30×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、「おもて」の数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613740,
				cardmarket: 571194,
			},
		},
	],
	rarity: "Promo",
	dexId: [3],
}

export default card
