import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ネイティオ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "かこと みらいを みとおせる。 まいにち たいようの うごきを みつづけている ふしぎな ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ネイティ" },
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サイコシフト" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。自分のバトルポケモン1匹の特殊状態を1つ選び、回復させる。その後、相手のバトルポケモン1匹を、選んだものと同じ特殊状態にする。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エネバーン" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。そのポケモンにエネルギーがついているなら、そのエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698832,
				tcgplayer: 606002,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698832,
				tcgplayer: 606002,
			},
		},
	],
	rarity: "Rare",
	dexId: [178],
}

export default card
