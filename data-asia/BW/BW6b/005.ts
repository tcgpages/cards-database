import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "クルミル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "はっぱから 服を つくるので ファッションデザイナーから マスコットとして 人気がある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Grass"],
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
				cardmarket: 568395,
				tcgplayer: 601628,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568395,
				tcgplayer: 601628,
			},
		},
	],
	rarity: "Common",
	dexId: [540],
}

export default card
