import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーEX" },
	illustrator: "PLANETA",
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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563410,
				tcgplayer: 604096,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563410,
				tcgplayer: 604096,
			},
		},
	],
	rarity: "Double rare",
	dexId: [150],
}

export default card
