import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "からだの ちゅうしんにある あかい コアから よぞらに むかって なぞの でんぱを はっしんしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },
	level: 39,

	attacks: [
		{
			name: { ja: "スターブーメラン" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "のぞむなら、自分と自分についているすべてのカードを、自分の手札にもどしてよい。" },
		},
		{
			name: { ja: "コアフラッシュ" },
			cost: ["Psychic"],
			effect: { ja: "ポケパワー・ポケボディーを持っている相手のポケモン1匹に、50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698341,
				tcgplayer: 607003,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698341,
				tcgplayer: 607003,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [121],
}

export default card
