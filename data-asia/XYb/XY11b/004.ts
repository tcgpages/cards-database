import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ポポッコ" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "太陽の 光を 浴びるため 花びらを 広げるだけでなく 近づこうと 空に 浮かんでしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハネッコ" },

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562563,
				tcgplayer: 603309,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562563 },
		},
	],
	rarity: "Common",
	dexId: [188],
}

export default card
