import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "たいようの ぶんしんと うわさされる しんしゅの ポケモン。からだを かいてんさせて ひかりを はなつ。" },
	stage: "Basic",
	level: 29,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ひのひかり" },
			effect: { ja: "自分の場に「ルナトーン」がいるなら、自分の超ポケモンと闘ポケモン全員のワザは、相手のバトルポケモンの抵抗力に関係なく、ダメージを与える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソルチャージ" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "自分のトラッシュの基本エネルギーを1枚、自分のベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698633,
				tcgplayer: 606867,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698633,
				tcgplayer: 606867,
			},
		},
	],
	rarity: "Common",
	dexId: [338],
}

export default card
