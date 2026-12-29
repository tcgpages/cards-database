import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "フレフワン" },
	illustrator: "Wintr Wandr",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "体毛から 強烈な においを  いつも 出しているため パートナーは  鼻が 利かなくなってしまうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "シュシュプ" },

	attacks: [
		{
			name: { ja: "パフュームプレス" },
			damage: 60,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801289,
				tcgplayer: 630203,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [683],
}

export default card
