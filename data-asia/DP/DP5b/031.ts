import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、草の「たねポケモン」または超の「たねポケモン」を合計2枚まで選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "さいみんじゅつ" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698385,
				tcgplayer: 606965,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698385,
				tcgplayer: 606965,
			},
		},
	],
	rarity: "Common",
	dexId: [102],
}

export default card
