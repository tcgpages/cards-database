import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "メガスピアーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Grass"],
	stage: "MEGA",
	evolveFrom: { ja: "スピアーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ハザードスティンガー" },
			damage: 40,
			cost: ["Grass", "Grass"],
			effect: {
				ja: "このポケモンについているエネルギーをすべてトラッシュし、相手のバトルポケモンをどくとマヒにする。ポケモンチェックのとき、このどくでのせるダメカンの数は4個になる。",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562679,
				tcgplayer: 605499,
			},
		},
	],
	rarity: "None",
	dexId: [15],
}

export default card
