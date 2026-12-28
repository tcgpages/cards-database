import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ナゲツケサル" },
	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "ボスの 指示に 従い 見事な チームプレイで 好物の 木の実を 探して 仲間同士 助け合う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "いわとばし" },
			damage: 70,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568756 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [766],
}

export default card
