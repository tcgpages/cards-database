import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♂" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "にらみつける" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えない。" },
		},
		{
			name: { ja: "つのでつつく" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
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
				cardmarket: 678119,
				tcgplayer: 607154,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678119,
				tcgplayer: 607154,
			},
		},
	],
	rarity: "Common",
	dexId: [32],
}

export default card
