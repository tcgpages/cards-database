import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "クロツグの貢献" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分のトラッシュから、「ポケモン」と「基本エネルギー」を合計5枚まで選び、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677642,
				tcgplayer: 607460,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677642 },
		},
	],
	rarity: "Uncommon",
}

export default card
