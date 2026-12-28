import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 170,
	types: ["Fighting"],

	description: { ja: "年老いると 脱皮 しなくなる。 長く長く 生きた ゴローニャの カラは 苔むしていて 緑だ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴローン" },

	attacks: [
		{
			name: { ja: "いわなだれ" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン3匹にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 140,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564784,
				tcgplayer: 596578,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [76],
}

export default card
