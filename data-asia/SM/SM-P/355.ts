import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "６匹で １匹。 なにかあって １匹 減っても 翌朝に なると 必ず ６匹に 戻っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やどりぎのタネ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598432,
				cardmarket: 471409,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [102],
}

export default card
