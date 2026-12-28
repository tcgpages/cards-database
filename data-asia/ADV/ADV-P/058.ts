import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "スパーク" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "バリバリ" },
			damage: "40+",
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613636,
				cardmarket: 571045,
			},
		},
	],
	rarity: "Promo",
	dexId: [26],
}

export default card
