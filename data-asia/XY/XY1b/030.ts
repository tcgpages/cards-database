import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ダグトリオ" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "地中を 掘りすすんで 相手が 油断しているところを 別の 場所から 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ディグダ" },

	attacks: [
		{
			name: { ja: "じしん" },
			damage: 60,
			cost: ["Fighting"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "がんせきおとし" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564457,
				tcgplayer: 603161,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564457,
				tcgplayer: 603161,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [51],
}

export default card
