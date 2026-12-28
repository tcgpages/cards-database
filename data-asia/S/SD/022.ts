import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "丈夫なアゴと キバは 木造の 船 なら 簡単に 噛み砕く。 エサを巡り バスラオと 争う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481804,
				tcgplayer: 594929,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [318],
}

export default card
