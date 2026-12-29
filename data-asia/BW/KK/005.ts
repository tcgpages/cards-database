import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "コアルヒー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "飛ぶよりも 泳ぐのが 得意で 水中に 潜っては 大好きな 水ゴケを うれしそうに 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずとばし" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604733,
				cardmarket: 567498,
			},
		},
	],
	rarity: "None",
	dexId: [580],
}

export default card
