import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カラナクシ にしのうみ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",
	level: 27,

	attacks: [
		{
			name: { ja: "うみのいやし" },
			cost: [],
			effect: { ja: "コインを2回投げ、オモテの数ぶんのダメージカウンターを、自分のポケモン1匹からとる。" },
		},
		{
			name: { ja: "マッドショット" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678101,
				tcgplayer: 607161,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678101,
				tcgplayer: 607161,
			},
		},
	],
	rarity: "Common",
	dexId: [422],
}

export default card
