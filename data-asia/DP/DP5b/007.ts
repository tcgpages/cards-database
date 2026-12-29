import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },
	level: 45,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふくしゅうのキバ" },
			effect: { ja: "自分のベンチポケモンの数が、相手のベンチポケモンの数より少ないなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "きずをこがす" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、相手をやけどにする。" },
		},
		{
			name: { ja: "ぐれんのほのお" },
			damage: 60,
			cost: ["Fire", "Fire"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698328,
				tcgplayer: 606974,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698328,
				tcgplayer: 606974,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [229],
}

export default card
