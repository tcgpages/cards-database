import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "怒らせると 暴れるだけでなく 強い 磁力を 放つので 機械の 類は 壊れてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Metal"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571918 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [374],
}

export default card
