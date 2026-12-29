import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "レジアイス" },
	illustrator: "Takumi Wada",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "マイナス２００度まで 冷えこむ 冷気を 操り 近づいたものを あっという間に 氷漬けにする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つらら" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "ふぶき" },
			damage: 90,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801263,
				tcgplayer: 630190,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [378],
}

export default card
