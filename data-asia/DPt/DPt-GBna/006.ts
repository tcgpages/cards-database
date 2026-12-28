import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "フローゼル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "りょうしまちに おおく みられ おぼれた ひとを たすけたり とった えものを はこんでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブイゼル" },
	level: 27,

	attacks: [
		{
			name: { ja: "ひれカッター" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ジェットスクリュー" },
			damage: "30+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678449,
				tcgplayer: 608997,
			},
		},
	],
	rarity: "None",
	dexId: [419],
}

export default card
