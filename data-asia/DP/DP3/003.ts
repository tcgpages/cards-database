import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "あめの ふった よくじつは せなかの はなの かおりが つよまる。かおりに さそわれ ポケモンが あつまる。" },
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },
	level: 51,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ミラクルアロマ" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、どく・やけど・ねむりのうち1つを選び、相手のバトルポケモン1匹をその状態にする。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ジャイアントブルーム" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のダメージカウンターを4個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698771,
				tcgplayer: 605994,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698771,
				tcgplayer: 605994,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [3],
}

export default card
