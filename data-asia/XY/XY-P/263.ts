import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガヤドランEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "MEGA",
	evolveFrom: { ja: "ヤドランEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ロールロールスピン" },
			damage: "100+",
			cost: ["Water", "Water", "Water"],
			effect: { ja: "このポケモンをこんらんにする。次の自分の番、このポケモンが使う「ロールロールスピン」のダメージは「 100」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602167,
				cardmarket: 554028,
			},
		},
	],
	rarity: "Promo",
	dexId: [80],
}

export default card
