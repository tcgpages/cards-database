import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],

	description: { ja: "どんな ばしょにも すみついて いきていける せいめいりょく。 けいかいしんが とても つよい。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "しっぽをふる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えない。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698872,
				tcgplayer: 605962,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698872,
				tcgplayer: 605962,
			},
		},
	],
	rarity: "Common",
	dexId: [19],
}

export default card
