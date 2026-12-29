import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ヌメラ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "一番 弱い ドラゴンポケモン。 ヌメヌメの 体が 乾かないよう ジメジメした 日陰で 暮らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぬめぬめ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Water", "Fairy"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564361,
				tcgplayer: 603358,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564361 },
		},
	],
	rarity: "Common",
	dexId: [704],
}

export default card
