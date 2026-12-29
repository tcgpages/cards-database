import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "プルートの選択" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札から「ロトム」を1枚選び、自分の場の「ロトム」と入れ替える。もとの「ロトム」についていたカードとダメージカウンターはすべて、新しい「ロトム」に引きつぐ（受けていた特殊状態・効果は、すべてなくなる）。その後、もとの「ロトム」を自分の山札にもどし、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におく。\n使った番が終わっても、このカードはトラッシュにおかず、自分の手札にもどす。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678160,
				tcgplayer: 607227,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678160 },
		},
	],
	rarity: "Uncommon",
}

export default card
