import { Card } from "../../../interfaces"
import Set from "../20th"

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
			name: { ja: "ヒートタイフーン" },
			damage: "100+",
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーの数ぶんコインを投げ、オモテの数×50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563042,
				tcgplayer: 605198,
			},
		},
	],
	rarity: "None",
	dexId: [6],
}

export default card
