import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ダグトリオ" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "地中を 掘り進んで 相手が 油断しているところを 別の 場所から 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ディグダ" },
	level: 36,

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "じしん" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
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
				cardmarket: 562510,
				tcgplayer: 606100,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [51],
}

export default card
