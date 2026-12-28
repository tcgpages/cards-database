import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "地底探険隊" },
	illustrator: "Kagemaru Himeno",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札のカードを下から4枚見て、好きなカードを2枚選び、手札に加える。その後、残りのカードを好きな順番にして、山札の下にもどす。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678158,
				tcgplayer: 607222,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678158,
				tcgplayer: 607222,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
