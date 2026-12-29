import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ニドキング" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "しっぽの いちげきは でんちゅうを まるで マッチぼうのように まっぷたつに へしおってしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーノ" },
	level: 55,

	attacks: [
		{
			name: { ja: "どくをすりこむ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "相手をどくにする。のぞむなら、ダメージを与えてどくにする前に、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替えてよい（新しく出てきたポケモンにダメージを与えてどくにする）。",
			},
		},
		{
			name: { ja: "プライドアタック" },
			damage: "60+",
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「ニドクイン」の数ぶんコインを投げ、オモテ×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698825,
				tcgplayer: 605945,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698825 },
		},
	],
	rarity: "Rare",
	dexId: [34],
}

export default card
