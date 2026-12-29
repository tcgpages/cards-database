import { Card } from "../../../interfaces"
import Set from "../L1a"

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
		{
			name: { ja: "なみのり" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669938,
				tcgplayer: 608026,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669938 },
		},
	],
	rarity: "Uncommon",
	dexId: [160],
}

export default card
