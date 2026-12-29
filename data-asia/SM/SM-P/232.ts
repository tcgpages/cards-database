import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "デオキシス" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "宇宙ウイルスが 突然変異を 起こして ポケモンに なった。 オーロラの 近くに 現れる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "パワーサクション" },
			effect: { ja: "自分の番に1回使える。自分のポケモンについているエネルギーを1個、自分の場の「デオキシス」につけ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコブースト" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「サイコブースト」のダメージは「50」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598309,
				cardmarket: 469749,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [386],
}

export default card
