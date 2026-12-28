import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "メガリザードンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "MEGA",
	evolveFrom: { ja: "リザードンEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "グレンダイブ" },
			damage: 300,
			cost: ["Fire", "Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564391 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564391 },
		},
	],
	rarity: "Secret Rare",
	dexId: [6],
}

export default card
