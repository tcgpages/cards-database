import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "グランブル" },
	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "若い 女性に 大人気だが 臆病な上に 繊細なので 番犬 としては 無能だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブルー" },

	attacks: [
		{
			name: { ja: "くらいつく" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "とびだしヘッド" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481904,
				tcgplayer: 594949,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [210],
}

export default card
