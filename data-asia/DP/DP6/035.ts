import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "スボミー" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],
	stage: "Basic",
	level: 8,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ロゼリア」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
		{
			type: "Poke-BODY",
			name: { ja: "どくのこうそ" },
			effect: { ja: "このポケモンは、どくになっている相手のポケモンのワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "なかよし" },
			cost: [],
			effect: { ja: "自分の山札の「ポケモン」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690594,
				tcgplayer: 608116,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690594,
				tcgplayer: 608116,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [406],
}

export default card
