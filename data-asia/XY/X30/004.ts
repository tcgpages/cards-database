import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "フラベベ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "花の 秘めた 力を 引き出して 自在に 操る。 フラベベが 持つ 花は もはや 体の 一部だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564415,
				tcgplayer: 606018,
			},
		},
	],
	rarity: "None",
	dexId: [669],
}

export default card
