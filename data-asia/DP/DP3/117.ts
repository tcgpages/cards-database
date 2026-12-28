import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ハマナのリサーチ" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札から、「たねポケモン」または「基本エネルギー」を合計2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698900,
				tcgplayer: 605963,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698900 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698900 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698900,
				tcgplayer: 605963,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
