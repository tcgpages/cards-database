import { Card } from "../../../interfaces"
import Set from "../PtS"

const card: Card = {
	set: Set,
	name: { ja: "パルキア" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	level: 62,

	attacks: [
		{
			name: { ja: "ゾーンシフト" },
			cost: ["Water"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "パールブラスト" },
			damage: 60,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分のエネルギーを1個、手札にもどしてよい。その場合、相手のエネルギーを1個、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676446,
				tcgplayer: 607931,
			},
		},
	],
	rarity: "None",
	dexId: [484],
}

export default card
