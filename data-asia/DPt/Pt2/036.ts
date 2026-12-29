import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♀" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "おてつだい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札の「サポーター」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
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
				cardmarket: 678116,
				tcgplayer: 607153,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678116,
				tcgplayer: 607153,
			},
		},
	],
	rarity: "Common",
	dexId: [29],
}

export default card
