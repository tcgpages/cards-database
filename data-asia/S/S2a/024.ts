import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ヨワシ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "１匹では とても ひ弱なため 群れることで 敵に 立ち向かう 能力を 獲得した。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんかいのうず" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を8枚引く。" },
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570297 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [746],
}

export default card
