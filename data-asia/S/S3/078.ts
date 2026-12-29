import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "エネコ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "自分の 尻尾を 追いかけて 遊んでいると 目を 回すといった 可愛らしい 一面を みせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドローアップ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からエネルギーを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ねこキック" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568784 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [300],
}

export default card
