import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "エモンガ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "マントのような 膜で 滑空。 電気を まき散らして 敵も 味方も 感電 させまくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネキャッチ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュにある基本エネルギーを3枚、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ボルトチェンジ" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "このポケモンをベンチの雷ポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564917,
				tcgplayer: 599254,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [587],
}

export default card
