import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "シャワーズの ぜんしんの ひれが こきざみに ふるえはじめるのは すうじかんごに あめがふる しるし。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "デュアルスプラッシュ" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれ30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669013 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669013 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669013 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669013 },
		},
	],
	rarity: "Uncommon",
	dexId: [134],
}

export default card
