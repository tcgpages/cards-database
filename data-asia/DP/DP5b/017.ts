import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "レジアイス" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ひょうがきに できた こおりで からだが つくられている。マイナス ２００どの れいきを あやつる。" },
	stage: "Basic",
	level: 43,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "レジムーブ" },
			effect: {
				ja: "自分の番に1回使える。自分の手札を2枚トラッシュ。その後、相手のバトル場の「進化していないポケモン」1匹を、相手のベンチポケモンと入れ替える（入れ替えるベンチポケモンは相手プレイヤーが選ぶ）。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "アイスリフレクト" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "前の相手の番に、自分がワザのダメージを受けていたなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698353,
				tcgplayer: 606994,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698353,
				tcgplayer: 606994,
			},
		},
	],
	rarity: "Rare",
	dexId: [378],
}

export default card
