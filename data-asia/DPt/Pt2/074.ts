import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カクレオン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",
	level: 34,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "カラフルボディー" },
			effect: { ja: "このポケモンは、草\n炎\n水\n雷\n超\n闘\n悪\n鋼\n無の9つのタイプを持つ。" },
		},
	],

	attacks: [
		{
			name: { ja: "トリプルスマッシュ" },
			damage: "10+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678154,
				tcgplayer: 607150,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678154,
				tcgplayer: 607150,
			},
		},
	],
	rarity: "Common",
	dexId: [352],
}

export default card
