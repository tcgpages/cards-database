import { Card } from "../../../interfaces"
import Set from "../SVF"

const card: Card = {
	set: Set,

	name: {
		ja: "キャンセルコロン",
		'zh-tw': "消除香水"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "この番の終わりまで、相手のバトルポケモンの特性は、すべてなくなる。（新しくバトル場に出したポケモンもふくむ。）",
		'zh-tw': "在這個回合結束前，對手的戰鬥寶可夢的特性全部消除。（包含新上戰鬥場的寶可夢。）"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 723843,
				tcgplayer: 588964,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card