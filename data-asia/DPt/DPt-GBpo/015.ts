import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ママのきづかい" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からカードを2枚引く。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678443,
				tcgplayer: 608984,
			},
		},
	],
	rarity: "None",
}

export default card
