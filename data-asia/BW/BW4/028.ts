import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "体の 大きな ポケモンに 取りついて 静電気を 吸い取り 蓄電袋に 電気を  ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569261,
				tcgplayer: 601393,
			},
		},
	],
	rarity: "Common",
	dexId: [595],
}

export default card
