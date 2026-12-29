import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ブイゼル" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "首の 浮き袋を ふくらませて 水面に 顔を 出し 地上の 獲物の 動きを 探るのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からサポートを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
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
			thirdParty: { tcgplayer: 735184 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [418],
}

export default card
