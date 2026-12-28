import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ガバイト" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "ガバイトの ウロコから つくった くすりが ふじのやまいを なおすと ふるくから しんじられてきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "フカマル" },
	level: 32,

	attacks: [
		{
			name: { ja: "あつめる" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュのエネルギーを2枚まで選び、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "ふしぎなてかり" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン1匹に、ダメージカウンターを4個のせる。ウラなら、自分のポケモン1匹から、ダメージカウンターを4個とる。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699093,
				tcgplayer: 605857,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699093,
				tcgplayer: 605857,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [444],
}

export default card
