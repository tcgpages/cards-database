import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },
	level: 59,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "こおりをまとう" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の手札の水エネルギーを好きなだけ選び、このポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "コールドクラッシュ" },
			damage: 70,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュ。その後、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678098,
				tcgplayer: 607197,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678098,
				tcgplayer: 607197,
			},
		},
	],
	rarity: "Rare",
	dexId: [365],
}

export default card
