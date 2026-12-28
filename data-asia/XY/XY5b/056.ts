import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "パッチール" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "同じ ブチ模様の パッチールが 偶然に 出会う 確率は ４０億分の１ 以下だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フラフラウォーク" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。ウラなら、このポケモンをこんらんにする。" },
		},
		{
			name: { ja: "さわぐ" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563810,
				tcgplayer: 603787,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563810,
				tcgplayer: 603787,
			},
		},
	],
	rarity: "Common",
	dexId: [327],
}

export default card
