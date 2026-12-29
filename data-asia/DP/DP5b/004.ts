import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ツチニン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "じめんの したで せいちょうする。 ほとんど みえない めの かわりに しょっかくで ようすを さぐる。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かじりつく" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698323,
				tcgplayer: 606986,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698323,
				tcgplayer: 606986,
			},
		},
	],
	rarity: "Common",
	dexId: [290],
}

export default card
