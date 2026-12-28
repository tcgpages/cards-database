import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ニャオニクス" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "耳の 内側の 目玉模様から サイコパワーを 出すが  あまりにも 強力なので ふさいでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャスパー" },

	attacks: [
		{
			name: { ja: "テレポートブレイク" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "30+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564927,
				tcgplayer: 599265,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [678],
}

export default card
