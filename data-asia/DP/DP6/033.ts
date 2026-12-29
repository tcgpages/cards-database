import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ムウマ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "こもりうた" },
			cost: [],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "あくむのうたげ" },
			cost: ["Psychic"],
			effect: { ja: "相手がねむりなら、相手に50ダメージを与え、自分のダメージカウンターを5個とる。相手がねむりでないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690592,
				tcgplayer: 608192,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690592,
				tcgplayer: 608192,
			},
		},
	],
	rarity: "Common",
	dexId: [200],
}

export default card
