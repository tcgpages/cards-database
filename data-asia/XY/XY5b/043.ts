import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "体の 中心にある 赤いコアから 夜空に 向かって ナゾの 電波を 発信している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },

	attacks: [
		{
			name: { ja: "シンクロスター" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンについているエネルギーの数が同じなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563797,
				tcgplayer: 603788,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563797,
				tcgplayer: 603788,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [121],
}

export default card
