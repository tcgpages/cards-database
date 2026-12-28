import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "グランブル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "かおに にあわず おくびょう。 しかし ひとたび おこりはじめると おおきな キバで はんげきする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブルー" },
	level: 34,

	attacks: [
		{
			name: { ja: "ひるませる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "いかり" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698711,
				tcgplayer: 606760,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698711,
				tcgplayer: 606760,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [210],
}

export default card
