import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "メガヘルガーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "MEGA",
	evolveFrom: { ja: "ヘルガーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "インフェルノファング" },
			damage: "80+",
			cost: ["Fire", "Fire"],
			effect: { ja: "のぞむなら、このポケモンについている炎エネルギーをすべてトラッシュしてよい。その場合、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563444 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563444 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [229],
}

export default card
