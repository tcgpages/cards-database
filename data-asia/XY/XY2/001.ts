import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "キャタピー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "頭の 触覚から 強烈な においを 出して 敵を 追い払い 身を守る。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "てきおうしんか" },
			effect: { ja: "このポケモンは、最初の自分の番や出したばかりの番でも進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564304,
				tcgplayer: 603334,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564304,
				tcgplayer: 603334,
			},
		},
	],
	rarity: "Common",
	dexId: [10],
}

export default card
