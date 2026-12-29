import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "カポエラー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "コマのように かいてんしながら たたかう。えんしんりょくの パワーで はかいりょくは １０ばいだ。" },
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "トリプルキック" },
			damage: "20×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "こんじょうスピン" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の進化前に「バルキー」のカードがあるとき、のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698401,
				tcgplayer: 606972,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698401,
				tcgplayer: 606972,
			},
		},
	],
	rarity: "Common",
	dexId: [237],
}

export default card
