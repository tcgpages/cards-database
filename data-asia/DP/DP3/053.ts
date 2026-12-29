import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "なかまを おうえんする しゅうせい。 まけそうになると からだから だす ひばなの かずが どんどん ふえる。" },
	stage: "Basic",
	level: 30,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "マイナスチャージ" },
			effect: {
				ja: "前の相手の番に、自分のポケモンがきぜつしていたなら、自分の番に1回使える。自分の山札からカードを2枚引く。このポケモンが特殊状態なら、または、この番に、すでに別のポケモンの「マイナスチャージ」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "タッグプレイ(−)" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "自分のベンチに「プラスル」がいるとき、のぞむなら、自分のエネルギーを1個、自分のベンチポケモンにつけ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698821,
				tcgplayer: 605940,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698821 },
		},
	],
	rarity: "Rare",
	dexId: [312],
}

export default card
