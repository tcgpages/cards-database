import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ラフレシア" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "はなびらの おおきさは せかいいち。 ひどい アレルギーを ひきおこす どくかふんを ばらまいて あるく。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },
	level: 41,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エナジーはんのう" },
			effect: {
				ja: "自分の番に1回、手札から草エネルギーまたは超エネルギーを出して、このポケモンにつけたとき、使える。相手のバトルポケモン1匹を、草をつけたならねむりに、超をつけたならどくにする。このポケモンが特殊状態なら、または、ワザ・ポケパワーの効果でエネルギーをつけたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しょうがいかふん" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「トレーナーのカード」を出して使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698443,
				tcgplayer: 606944,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698443,
				tcgplayer: 606944,
			},
		},
	],
	rarity: "Rare",
	dexId: [45],
}

export default card
