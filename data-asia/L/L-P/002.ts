import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "オーダイル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "おおきく ちからづよい あごで かみつくと そのまま くびをふって あいてを ずたずたに ひきちぎる。" },
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },

	attacks: [
		{
			name: { ja: "スピンテール" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608549,
				cardmarket: 566067,
			},
		},
	],
	rarity: "Promo",
	dexId: [160],
}

export default card
