import { Card } from "../../../interfaces"
import Set from "../20th"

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
			thirdParty: {
				cardmarket: 563034,
				tcgplayer: 605197,
			},
		},
	],
	rarity: "None",
	dexId: [10],
}

export default card
