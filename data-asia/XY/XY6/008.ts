import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ドクケイル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "襲われると 激しく 羽ばたいて 猛毒の 粉を まき散らす。 日が暮れると 行動を はじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）プラス" },
			effect: { ja: "このポケモンが、ワザのダメージで相手のポケモンをきぜつさせたなら、サイドを1枚多くとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "かぜのつぶて" },
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、50ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563617,
				tcgplayer: 603823,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563617,
				tcgplayer: 603823,
			},
		},
	],
	rarity: "Common",
	dexId: [269],
}

export default card
