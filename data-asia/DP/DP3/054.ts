import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♂" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "くさむらの うえに みみだけ だして まわりの けはいを さぐる。 もうどくの ツノで みを まもる。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "ポイズンスキン" },
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、1回でもオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698823,
				tcgplayer: 605946,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698823,
				tcgplayer: 605946,
			},
		},
	],
	rarity: "Common",
	dexId: [32],
}

export default card
