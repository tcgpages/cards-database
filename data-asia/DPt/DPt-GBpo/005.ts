import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "あるくのは にがてで こけたりするが ポッチャマの プライドは たかく きにせず どうどうと むねを はる。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "なみのり" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678433,
				tcgplayer: 608985,
			},
		},
	],
	rarity: "None",
	dexId: [393],
}

export default card
