import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "食べ物が 減る 冬の前に あちこちに 食べ物を 隠す 習性を 持っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つぶらなひとみ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ツメをたてる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568782 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [216],
}

export default card
