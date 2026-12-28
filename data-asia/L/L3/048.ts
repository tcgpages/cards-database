import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "40ねんまえに いんせきの おちた ばしょで はじめて みつかった。 にらむ だけで てきを ねむらせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ルナブラスト" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "じばく" },
			damage: 60,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このポケモンにも60ダメージ。おたがいのベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668833,
				tcgplayer: 608424,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668833 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668833 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668833 },
		},
	],
	rarity: "Rare",
	dexId: [337],
}

export default card
