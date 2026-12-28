import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ニドキング" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "尻尾の 一撃は 電柱を まるで マッチ棒のように 真っ二つに へし折ってしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーノ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "キングパレス" },
			effect: { ja: "このポケモンがいるかぎり、自分の「ニドクイン」が使うワザの、相手のバトルポケモンへのダメージは、「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワーラリアット" },
			damage: "60+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "自分のベンチの進化ポケモンの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562581 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562581 },
		},
	],
	rarity: "Uncommon",
	dexId: [34],
}

export default card
