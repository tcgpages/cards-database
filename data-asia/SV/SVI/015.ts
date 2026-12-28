import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ケロマツ" },
	illustrator: "MINAMINAMI Take",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "胸と 背中から 泡を 出す。  弾力のある 泡で 攻撃を 受け止めて  ダメージを 減らす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761035 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [656],
}

export default card
