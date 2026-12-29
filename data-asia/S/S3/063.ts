import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "フォクスライ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "狙った 獲物は こっそり マーキング。 においを 辿って 油断 したころ 盗みに 来るぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "クスネ" },

	attacks: [
		{
			name: { ja: "わるだくみ" },
			cost: ["Darkness"],
			effect: { ja: "自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "するどいキバ" },
			damage: 70,
			cost: ["Darkness", "Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568769 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [828],
}

export default card
