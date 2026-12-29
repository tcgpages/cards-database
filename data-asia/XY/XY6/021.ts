import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "雷雲の 中に いると 言われる 伝説の ポケモン。 雷を 自在に 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドリルくちばし" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "らくらい" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分のベンチポケモンを1匹選び、そのポケモンにも40ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563630,
				tcgplayer: 603895,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563630 },
		},
	],
	rarity: "Uncommon",
	dexId: [145],
}

export default card
