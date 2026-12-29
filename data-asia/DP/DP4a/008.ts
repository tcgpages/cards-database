import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "デルビル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "なきごえを つかいわけて きもちを つたえる。みごとな れんけいプレーで えものを おいこみ しとめる。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "ひのこ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698668,
				tcgplayer: 606765,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698668,
				tcgplayer: 606765,
			},
		},
	],
	rarity: "Common",
	dexId: [228],
}

export default card
