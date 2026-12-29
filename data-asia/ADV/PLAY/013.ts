import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "_のミュウ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミラクルリターン" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "エナジークラッシュ" },
			damage: "10×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の場のエネルギーの合計×10ダメージ。" },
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
				tcgplayer: 613918,
				cardmarket: 570940,
			},
		},
	],
	rarity: "Promo",
	dexId: [151],
}

export default card
