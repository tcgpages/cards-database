import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "あのよへ つれていこうとして こどもの てを ひっぱろうとするが はんたいに ふりまわされてしまう。" },
	stage: "Basic",
	level: "18",

	attacks: [
		{
			name: { ja: "おとどけ" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュのカードを1枚、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "はんどう" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690699 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690699,
				tcgplayer: 609347,
			},
		},
	],
	rarity: "None",
	dexId: [425],
}

export default card
