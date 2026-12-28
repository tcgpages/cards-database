import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ラランテスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "カリキリ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "フラワーサプライ" },
			damage: 40,
			cost: ["Grass"],
			effect: { ja: "自分のトラッシュにある基本エネルギーを2枚、自分のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "ソーラーブレード" },
			damage: 120,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "クロロサイズGX" },
			damage: "50×",
			cost: ["Grass"],
			effect: { ja: "このポケモンについている草エネルギーの数×50ダメージ。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564887,
				tcgplayer: 599224,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [754],
}

export default card
