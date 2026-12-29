import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ゴローン" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "イシツブテ" },

	attacks: [
		{
			name: { ja: "おしつぶす" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギー×10ダメージ。" },
		},
		{
			name: { ja: "ばくはつ" },
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモン全員に、それぞれ80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784353,
				tcgplayer: 612992,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784353,
				tcgplayer: 612992,
			},
		},
	],
	rarity: "Rare",
	dexId: [75],
}

export default card
