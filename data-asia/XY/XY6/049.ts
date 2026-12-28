import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "メガラティオスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Dragon"],
	stage: "MEGA",
	evolveFrom: { ja: "ラティオスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ソニックエース" },
			cost: ["Water", "Psychic", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、相手のポケモン1匹に、120ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563658,
				tcgplayer: 603841,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563658 },
		},
	],
	rarity: "Double rare",
	dexId: [381],
}

export default card
