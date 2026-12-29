import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "アカギの策略" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札から、「サポーター」と「基本エネルギー」と「名前に『ギンガ団の発明』とつくトレーナー」を、それぞれ1枚ずつ選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678692,
				tcgplayer: 607094,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678692,
				tcgplayer: 607094,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
