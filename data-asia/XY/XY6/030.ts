import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "エルレイドEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "こうそくづき" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンをベンチポケモンと入れ替えてよい。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "サイドスラッシャー" },
			damage: "50+",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "自分のサイドの枚数×20ダメージを追加。" },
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
				cardmarket: 563639,
				tcgplayer: 603833,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563639,
				tcgplayer: 603833,
			},
		},
	],
	rarity: "Double rare",
	dexId: [475],
}

export default card
