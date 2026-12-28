import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ナゾノクサ" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "ひるまは ねっこの あしを じめんに うめて うごかないことが おおい。 よる あるきまわって タネを まく。" },
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "しびれごな" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ちょっとすいとる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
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
				cardmarket: 698307,
				tcgplayer: 606989,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698307,
				tcgplayer: 606989,
			},
		},
	],
	rarity: "Common",
	dexId: [43],
}

export default card
