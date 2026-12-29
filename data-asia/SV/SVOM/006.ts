import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "マリィのギモー" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "だまし討ちなど 卑怯な 戦法を 好むのは 自分の 筋力に 自信が ないから。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリィのベロバー" },

	attacks: [
		{
			name: { ja: "どつく" },
			damage: 60,
			cost: ["Darkness", "Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 812487 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [860],
}

export default card
