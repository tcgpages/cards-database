import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "フワライド" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "フワンテ" },
	level: 48,

	attacks: [
		{
			name: { ja: "おとどけ" },
			cost: [],
			effect: { ja: "自分のトラッシュのカードを1枚、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "のせてくる" },
			cost: [],
			effect: {
				ja: "自分の山札の「たねポケモン」を2枚まで選び、自分のベンチに出す。のぞむなら、出したポケモンそれぞれに1枚ずつ、自分の山札の基本エネルギーをつけてよい。その後、山札を切る。",
			},
		},
		{
			name: { ja: "あやしいかぜ" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにし、次の相手の番、相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690604,
				tcgplayer: 608133,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690604,
				tcgplayer: 608133,
			},
		},
	],
	rarity: "Rare",
	dexId: [426],
}

export default card
