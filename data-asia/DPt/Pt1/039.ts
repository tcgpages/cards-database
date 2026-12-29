import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ベトベター" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "ぶんれつ" },
			cost: [],
			effect: { ja: "自分の山札の「ベトベター」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "どくガス" },
			cost: ["Psychic"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678626,
				tcgplayer: 607024,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678626,
				tcgplayer: 607024,
			},
		},
	],
	rarity: "Common",
	dexId: [88],
}

export default card
