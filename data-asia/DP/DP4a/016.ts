import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "オムスター" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "らせんじょうの カラが おおきく なりすぎたことが げんいんで ぜつめつしたと かんがえられている。" },
	stage: "Stage2",
	evolveFrom: { ja: "オムナイト" },
	level: 53,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "げんしのうず" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手のベンチの進化ポケモン全員を、それぞれ1進化ぶん退化させる。退化のためにはがした「ポケモンのカード」は、相手プレイヤーの手札にもどす。この番に、すでに別の「げんしのうず」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "つきかえす" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698676,
				tcgplayer: 606780,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698676,
				tcgplayer: 606780,
			},
		},
	],
	rarity: "Rare",
	dexId: [139],
}

export default card
