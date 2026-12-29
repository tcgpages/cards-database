import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ケロマツ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "胸と 背中から 泡を 出す。 弾力のある 泡で 攻撃を 受け止めて ダメージを 減らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "みずきり" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564565,
				tcgplayer: 606194,
			},
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [656],
}

export default card
