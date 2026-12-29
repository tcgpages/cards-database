import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "高い 知能を 持つ ポケモン。 腕を 折りたたんで 飛べば ジェット機を 追い越す スピードだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ブレイクスルー" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ラグーンフライト" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564922,
				tcgplayer: 599259,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [381],
}

export default card
