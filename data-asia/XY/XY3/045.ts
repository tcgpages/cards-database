import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "サワムラー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "脚が 自由に 伸び縮みして 遠く 離れている 場合でも 相手を 蹴り上げることができる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のびるキック" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "かいてんげり" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564100,
				tcgplayer: 603481,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564100 },
		},
	],
	rarity: "Common",
	dexId: [106],
}

export default card
