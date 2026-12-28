import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エネアース" },
			effect: {
				ja: "このパワーは、相手の番に、自分のポケモンが、相手のワザによるダメージを受けてきぜつしたとき、1回使うことができる。自分のトラッシュから、そのポケモンについていた基本エネルギーを1枚選び出し、このポケモンにつける。その番に、すでに自分の別のポケモンの「エネアース」を使っていたなら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "らいげき" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、自分の雷エネルギーをすべてトラッシュしてよい。その場合、このワザのダメージは「90」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765704 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765704 },
		},
	],
	rarity: "Rare",
	dexId: [171],
}

export default card
