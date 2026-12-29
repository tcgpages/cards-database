import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "リボンのような 触角で サイコパワーを 増幅させる。 なにかを じっと 見つめている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なげキッス" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、ダメカンを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564923,
				tcgplayer: 599260,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [574],
}

export default card
