import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "しんかのとき すがたと のうりょくが かわることで きびしい かんきょうに たいおうする めずらしい ポケモン。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「イーブイ」を好きなだけ選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "とびかかる" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698706,
				tcgplayer: 606754,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698706,
				tcgplayer: 606754,
			},
		},
	],
	rarity: "Common",
	dexId: [133],
}

export default card
