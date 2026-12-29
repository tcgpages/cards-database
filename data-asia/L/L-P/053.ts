import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんかのきおく" },
			effect: { ja: "このポケモンは、自分の場の「イーブイから進化するポケモン」に書いてあるワザをすべて使える。［ワザに必要なエネルギーがついていないなら、使えない。］" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラーレイ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「10」ずつ回復する。" },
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
				tcgplayer: 608592,
				cardmarket: 566193,
			},
		},
	],
	rarity: "Promo",
	dexId: [196],
}

export default card
