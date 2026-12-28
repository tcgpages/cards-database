import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },
	level: 61,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サイココネクト" },
			effect: { ja: "自分の番に何回でも使える。自分のベンチポケモンの超エネルギーを1個選び、自分のバトルポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "エネバースト" },
			damage: "20+",
			cost: ["Psychic"],
			effect: { ja: "自分と相手のエネルギーの合計×10ダメージを追加。" },
		},
		{
			name: { ja: "サイコディフェンダー" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番の終わりまで、自分の弱点は、すべてなくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678632,
				tcgplayer: 607054,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678632,
				tcgplayer: 607054,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [282],
}

export default card
