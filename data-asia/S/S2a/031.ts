import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Psychic"],
	stage: "VMAX",
	evolveFrom: { ja: "サーナイトV" },

	attacks: [
		{
			name: { ja: "ダイキュアー" },
			damage: 180,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンのHPを「50」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570304 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [282],
}

export default card
