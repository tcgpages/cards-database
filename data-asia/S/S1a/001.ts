import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "キャタピー" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "頭の 触角から 強烈な においを だして 敵を 追いはらい 身を守る。" },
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
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570184 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [10],
}

export default card
