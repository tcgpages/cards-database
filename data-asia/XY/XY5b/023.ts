import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "世界一 美しい ポケモン。 ミロカロスを モデルにした 絵画や 彫刻が たくさん ある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きらめくはもん" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。自分のトラッシュから好きなカードを1枚選び、相手に見せてから、手札に加える。" },
		},
	],

	attacks: [
		{
			name: { ja: "アクアスワール" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンをベンチポケモンと入れ替えてよい。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563777 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563777 },
		},
	],
	rarity: "Rare",
	dexId: [350],
}

export default card
