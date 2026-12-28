import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ミュウV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "エックスボール" },
			damage: "30×",
			cost: ["Psychic", "Psychic"],
			effect: { ja: "おたがいのバトルポケモンについているエネルギーの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481884,
				tcgplayer: 594945,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [151],
}

export default card
