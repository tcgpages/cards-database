import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ポワルン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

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
			name: { ja: "ウェザーボール" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場に自分の「スタジアム」があるなら、自分のダメージカウンターを3個とる。場に相手の「スタジアム」があるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698505,
				tcgplayer: 606886,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698505,
				tcgplayer: 606886,
			},
		},
	],
	rarity: "Rare",
	dexId: [351],
}

export default card
