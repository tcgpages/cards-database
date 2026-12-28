import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ケロマツ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "胸と 背中から 泡を 出す。 弾力のある 泡で 攻撃を 受け止めて ダメージを 減らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびはねる" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564509,
				tcgplayer: 603097,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564509,
				tcgplayer: 603097,
			},
		},
	],
	rarity: "Common",
	dexId: [656],
}

export default card
