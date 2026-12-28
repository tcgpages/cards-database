import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ヌオー" },
	illustrator: "otumami",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "船底や 川の岩に 頭を ぶつけまくっても 気にせず 気ままに 泳いでいる のんきな ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウパー" },

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "きまぐれインパクト" },
			damage: 180,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のサイドの残り枚数が6枚・4枚・2枚なら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571963 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [195],
}

export default card
