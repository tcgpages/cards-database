import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "カジリガメ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "首が 伸び縮みする。 離れた ところから 首を 一気に 伸ばし 鋭い キバで 敵を しとめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カムカメ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ロケットずつき" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523760,
				tcgplayer: 594267,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [834],
}

export default card
