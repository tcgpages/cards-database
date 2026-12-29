import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "オコリザル" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ある研究者の 学説では モンスターボールの 中でも オコリザルは 怒っているらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "マンキー" },

	attacks: [
		{
			name: { ja: "あばれパンチ" },
			damage: 70,
			cost: ["Fighting"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723880,
				tcgplayer: 593335,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [57],
}

export default card
