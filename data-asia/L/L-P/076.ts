import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "デオキシス" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "うちゅうウィルスが とつぜんへんいを おこして ポケモンに なった。 オーロラの ちかくに あらわれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "セルストーム" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "このポケモンについている超エネルギーを2個トラッシュし、このポケモンのHPを「60」回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608615,
				cardmarket: 566216,
			},
		},
	],
	rarity: "Promo",
	dexId: [386],
}

export default card
