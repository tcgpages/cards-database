import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "かざんの ほらあなに せいそく。 じゅうじの ツメを くいこませて カベや てんじょうを はいまわる。" },
	stage: "Basic",
	level: 47,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "もらいび" },
			effect: { ja: "自分の番に1回使える。自分のポケモンの炎エネルギーを1個選び、このポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "マグマストーム" },
			damage: "40+",
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の基本エネルギーを好きなだけトラッシュしてよい。その場合、トラッシュしたエネルギーの枚数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698463,
				tcgplayer: 606905,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698463,
				tcgplayer: 606905,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [485],
}

export default card
