import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "イシツブテ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "草原や 山に 生息する。 石ころに 似ていて 気がつかず 踏んだり つまずいたりしてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564343,
				tcgplayer: 603355,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564343 },
		},
	],
	rarity: "Common",
	dexId: [74],
}

export default card
