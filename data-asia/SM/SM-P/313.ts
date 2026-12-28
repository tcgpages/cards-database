import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ニャヒート" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "なつくと トレーナーにも 甘えるが 力は 強く ツメも 鋭い。 全身 傷だらけに されるぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャビー" },

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598390,
				cardmarket: 470124,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [726],
}

export default card
