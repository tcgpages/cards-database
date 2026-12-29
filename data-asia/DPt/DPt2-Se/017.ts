import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "リョウの採集" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分のトラッシュから、「SPポケモン」または「基本エネルギー」を合計2枚まで選び、相手プレイヤーに見せてから、手札に加える。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 608772 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	rarity: "None",
}

export default card
