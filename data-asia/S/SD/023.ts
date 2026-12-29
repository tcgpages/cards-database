import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "おしりの 穴から 飲み込んだ 海水を 噴き出し 泳ぐ。 血の 匂いには とても 敏感。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	attacks: [
		{
			name: { ja: "アクアジェット" },
			damage: 50,
			cost: ["Water"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481809,
				tcgplayer: 594930,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [319],
}

export default card
