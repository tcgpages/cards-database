import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ポワルン 太陽の姿" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "てんきによって すがたが かわる。 みずの ぶんしと そっくりなことが さいきんになって はっけんされた。" },
	stage: "Basic",
	level: 35,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "てんきや" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から「ポワルン」を1枚選び、このポケモンと入れ替える（ついているカード、ダメージカウンター、受けている特殊状態・効果などは、すべてそのままで、このポケモンは、入れ替えたカードのポケモンになる）。その後、このカードを自分の山札にもどし、山札を切る。この番に、すでに別の「てんきや」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ひのこ" },
			damage: 40,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698462,
				tcgplayer: 606889,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698462,
				tcgplayer: 606889,
			},
		},
	],
	rarity: "Rare",
	dexId: [351],
}

export default card
