import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "あるくのは にがてで こけたりするが ポッチャマの プライドは たかく きにせず どうどうと むねを はる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678473,
				tcgplayer: 609055,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678473,
				tcgplayer: 609055,
			},
		},
	],
	rarity: "None",
	dexId: [393],
}

export default card
