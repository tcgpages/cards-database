import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ドガース" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "くうきよりも かるい ガスを からだに ためて うかんでいる。 ガスは くさいうえに ばくはつする。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どくえんまく" },
			damage: 10,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手をどくにする。次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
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
				cardmarket: 698691,
				tcgplayer: 606769,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698691,
				tcgplayer: 606769,
			},
		},
	],
	rarity: "Common",
	dexId: [109],
}

export default card
