import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "長い ツノを 振り回して 攻撃してくる。 寒いときは 森の 奥に 姿を 隠す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うしろなげ" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "自分のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ヘビースープレックス" },
			damage: "40+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563319,
				tcgplayer: 604035,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563319 },
		},
	],
	rarity: "Uncommon",
	dexId: [127],
}

export default card
