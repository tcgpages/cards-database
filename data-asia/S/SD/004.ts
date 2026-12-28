import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "集団で 現れることもある。 猛スピードで 飛び回り お尻の 毒針で 刺しまくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 80,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481714,
				tcgplayer: 594911,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [15],
}

export default card
