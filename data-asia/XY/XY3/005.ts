import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "メガヘラクロスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "MEGA",
	evolveFrom: { ja: "ヘラクロスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ビッグバンホーン" },
			damage: "180-",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564060,
				tcgplayer: 603475,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564060 },
		},
	],
	rarity: "Double rare",
	dexId: [214],
}

export default card
