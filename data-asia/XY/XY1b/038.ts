import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒトツキ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "死者の 魂が 古代の 剣に 宿って 生まれたらしい。 人に とりつき 命を 吸う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 10,
			cost: ["Metal"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564465,
				tcgplayer: 603170,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564465,
				tcgplayer: 603170,
			},
		},
	],
	rarity: "Common",
	dexId: [679],
}

export default card
