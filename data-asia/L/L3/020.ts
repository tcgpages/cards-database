import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "イノムー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ながい たいもうに おおわれて めのまえの ようすが わからず ひたすらに とっしんを くりかえす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウリムー" },

	attacks: [
		{
			name: { ja: "ふぶき" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: {
				ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。ウラなら、自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］",
			},
		},
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668805,
				tcgplayer: 608396,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668805 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668805 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668805 },
		},
	],
	rarity: "Uncommon",
	dexId: [221],
}

export default card
