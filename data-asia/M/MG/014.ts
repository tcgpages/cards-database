import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "メガゲンガーex" },
	illustrator: "Ultimateinudog",
	category: "Pokemon",
	hp: 350,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かげかくし" },
			effect: {
				ja: "このポケモンがいるかぎり、自分の悪ポケモンが、相手の「ポケモンex」からワザのダメージを受けてきぜつしたとき、とられるサイドは1枚少なくなる。この特性の効果は重ならない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ヴォイドゲイル" },
			damage: 230,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 732902 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [94],
}

export default card
