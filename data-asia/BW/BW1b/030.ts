import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ナゲキ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "自分よりも 体の 大きな 相手を 投げたくなる 習性。 決まって ５匹で 群れを 作る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともえなげ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "やまあらし" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569964,
				tcgplayer: 600890,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569964,
				tcgplayer: 600890,
			},
		},
	],
	rarity: "Common",
	dexId: [538],
}

export default card
