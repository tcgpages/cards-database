import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ハスブレロ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "つりびとを みつけると すいちゅうから つりいとを ひっぱり ジャマして よろこぶ いたずらもの。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハスボー" },
	level: 26,

	attacks: [
		{
			name: { ja: "いやがらせ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「サポーター」を出して使えない。" },
		},
		{
			name: { ja: "すいとる" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698808,
				tcgplayer: 605932,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698808,
				tcgplayer: 605932,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [271],
}

export default card
