import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "メガカメックスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "MEGA",
	evolveFrom: { ja: "カメックスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ドレッドランチャー" },
			damage: 180,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている水エネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563105,
				tcgplayer: 605194,
			},
		},
	],
	rarity: "None",
	dexId: [9],
}

export default card
