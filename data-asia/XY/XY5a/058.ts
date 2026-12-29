import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ホルビー" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "シャベルのような 耳を 持つ。 穴掘りで 鍛えた 耳は 太い 根っこを 断ち切る 威力だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころばす" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563892,
				tcgplayer: 603653,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563892,
				tcgplayer: 603653,
			},
		},
	],
	rarity: "Common",
	dexId: [659],
}

export default card
