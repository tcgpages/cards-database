import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "4ほんのうでを すばやく うごかし あらゆる かくどから やすむことなく パンチや チョップを たたきこむ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	attacks: [
		{
			name: { ja: "あてみなげ" },
			damage: "40+",
			cost: ["Fighting"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
		{
			name: { ja: "ひゃくれつパンチ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている闘エネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668829,
				tcgplayer: 608420,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668829 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668829,
				tcgplayer: 608501,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668829 },
		},
	],
	rarity: "Uncommon",
	dexId: [68],
}

export default card
