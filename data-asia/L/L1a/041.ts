import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ひかりや ショックを きらう。 こうげきされると からだが ふくらみ はんげきが きょうりょくに なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ばいがえし" },
			damage: "20×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンにのっているダメカンの数×20ダメージ。" },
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
				cardmarket: 669955,
				tcgplayer: 608044,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669955 },
		},
	],
	rarity: "Holo Rare",
	dexId: [202],
}

export default card
