import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ドーブル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "しっぽを ふでのように つかって なわばりに マークを えがく。 その しゅるいは 5000いじょう。" },
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "いろえらび" },
			cost: [],
			effect: { ja: "自分の山札の基本エネルギーを3枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "トレース" },
			cost: ["Colorless"],
			effect: {
				ja: "コインを1回投げオモテなら、相手のベンチポケモンのワザを1つ選び、そのワザのダメージや効果を、このワザのものとして使う。（自分のエネルギーに関係する効果にしたがえないなら、このワザは失敗。）",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698880,
				tcgplayer: 605976,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698880,
				tcgplayer: 605976,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [235],
}

export default card
