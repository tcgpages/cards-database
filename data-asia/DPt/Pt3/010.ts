import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },
	level: 53,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かそく" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分のトラッシュの草エネルギーを1枚、このポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ウインドリターン" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の草エネルギーをすべて、自分の手札にもどしてよい。その場合、もどしたエネルギーの枚数×20ダメージを追加。" },
		},
		{
			name: { ja: "スピードひこう" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677532,
				tcgplayer: 607412,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677532 },
		},
	],
	rarity: "Holo Rare",
	dexId: [469],
}

export default card
