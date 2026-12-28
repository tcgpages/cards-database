import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "バーストボール" },
			damage: "30×",
			cost: ["Psychic"],
			effect: { ja: "このポケモンについている超エネルギーの数×30ダメージ。" },
		},
		{
			name: { ja: "チェンジダメージ" },
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンにのっているダメカンを、すべてのせ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602095,
				cardmarket: 553663,
			},
		},
	],
	rarity: "Promo",
	dexId: [150],
}

export default card
