import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "パルキアG LV.X" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "パルキアG" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ロストサイクロン" },
			effect: {
				ja: "自分の番に1回使える。ベンチポケモンが4匹以上いるプレイヤーは、自分のベンチポケモンを3匹選ぶ。その後、選んでいないポケモンと、そのポケモンについているすべてのカードを、それぞれのロストゾーンにおく（ベンチポケモンを選ぶのは自分から）。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロシュート" },
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを2個トラッシュし、相手のポケモン1匹に、80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678619,
				tcgplayer: 607084,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678619,
				tcgplayer: 607084,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [484],
	suffix: "SP",
}

export default card
