import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "電撃は １０万ボルト。 自分の 何倍も 大きい 相手を 一撃で 気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "らいめいだん" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手の「ポケモンEX」全員に、それぞれ50ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "エレキスマッシュ" },
			damage: "70+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563265,
				tcgplayer: 606553,
			},
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
