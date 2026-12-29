import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーGX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 110,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
		{
			name: { ja: "サイコクラッシュGX" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを、すべてトラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564719,
				tcgplayer: 596483,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [150],
}

export default card
