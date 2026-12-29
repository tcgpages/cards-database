import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "シママ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "放電すると たてがみが 光る。 たてがみが 輝く 回数や リズムで 仲間と 会話している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 568579,
				tcgplayer: 601547,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568579,
				tcgplayer: 601547,
			},
		},
	],
	rarity: "Common",
	dexId: [522],
}

export default card
