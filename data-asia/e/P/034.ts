import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ドンファン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴマゾウ" },

	attacks: [
		{
			name: { ja: "じしん" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "にどづき" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613705,
				cardmarket: 571224,
			},
		},
	],
	rarity: "Promo",
	dexId: [232],
}

export default card
