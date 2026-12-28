import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ビブラーバ" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんしょくのあらし" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、相手の山札のカードを上から1枚トラッシュ。" },
		},
	],

	attacks: [
		{
			name: { ja: "エクストリームアタック" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の「ポケモンLV.X」1匹に、150ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678153 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678153 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [330],
}

export default card
