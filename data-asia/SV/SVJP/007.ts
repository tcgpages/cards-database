import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "パオジアンex" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "わななくれいき" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札から「基本水エネルギー」を2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘイルブレード" },
			damage: "60×",
			cost: ["Water", "Water"],
			effect: { ja: "自分の場のポケモンについている水エネルギーを好きなだけトラッシュし、その枚数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 770912,
				tcgplayer: 588612,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [1002],
}

export default card
