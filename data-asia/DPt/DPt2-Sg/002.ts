import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ブースター四" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",
	level: 55,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ファイヤーテール" },
			damage: 40,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	rarity: "None",
	dexId: [136],
	suffix: "SP",
}

export default card
