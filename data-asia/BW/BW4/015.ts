import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "戦いになると ６枚の ハネから 火の粉の りんぷんを まき散らして あたり 一面を 火の海にする。" },
	stage: "Stage1",
	evolveFrom: { ja: "メラルバ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "やけつくりんぷん" },
			effect: { ja: "このポケモンがいるかぎり、相手のやけどのポケモンは、ポケモンチェックのときにのせるやけどのダメカンの数が4個になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヒートウインド" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを1個選び、トラッシュしてよい。その場合、相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569248,
				tcgplayer: 601429,
			},
		},
	],
	rarity: "Rare",
	dexId: [637],
}

export default card
