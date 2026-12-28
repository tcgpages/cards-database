import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガガブリアスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Dragon"],
	stage: "MEGA",
	evolveFrom: { ja: "ガブリアスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "クリムゾンエッジ" },
			damage: 180,
			cost: ["Water", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンにも、このポケモンにのっているダメカンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [445],
}

export default card
