import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "さゆうにある ユニットを こうそくで かいてん させるほどに だせる じりょくが つよくなる。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "スピードボール" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678462,
				tcgplayer: 608960,
			},
		},
	],
	rarity: "None",
	dexId: [81],
}

export default card
