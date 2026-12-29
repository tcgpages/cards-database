import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ボーマンダ" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ダブルフォール" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。この番、このポケモンが使うワザのダメージで、相手のポケモンをきぜつさせたなら、自分がサイドをとるとき、きぜつさせたポケモン1匹につき1枚、さらにサイドをとる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スチームブラスト" },
			damage: 100,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676222,
				tcgplayer: 607716,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676222 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [373],
}

export default card
