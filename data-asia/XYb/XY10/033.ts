import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "カブト" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "古代生物の 化石から 再生した ポケモン。 硬い 殻で 身を 守っている。" },
	stage: "RESTORED",
	evolveFrom: { ja: "こうらの化石 カブト" },

	attacks: [
		{
			name: { ja: "マッドショット" },
			damage: 30,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562975,
				tcgplayer: 602917,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562975 },
		},
	],
	rarity: "Common",
	dexId: [140],
}

export default card
