import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ホエルコ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "ワザエネルギーよりも多く水エネルギーがついているなら、多い水エネルギー×10ダメージを追加。追加できるのは水エネルギー2個ぶんまで。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677569,
				tcgplayer: 607396,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677569,
				tcgplayer: 607396,
			},
		},
	],
	rarity: "Common",
	dexId: [320],
}

export default card
