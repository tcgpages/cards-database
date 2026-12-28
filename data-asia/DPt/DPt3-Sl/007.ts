import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "シザリガーG" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",
	level: 61,

	attacks: [
		{
			name: { ja: "スマッシュターン" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 40,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676459,
				tcgplayer: 608737,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676459,
				tcgplayer: 608737,
			},
		},
	],
	rarity: "None",
	dexId: [342],
	suffix: "SP",
}

export default card
