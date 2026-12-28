import { Card } from "../../../interfaces"
import Set from "../Bk"

const card: Card = {
	set: Set,
	name: { ja: "MCのおしゃべり" },
	illustrator: "Kouki Saitou",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "コインを1回投げる。\nオモテなら、自分の山札からカードを3枚引く。\nウラなら、自分の山札からカードを2枚引く。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669903,
				tcgplayer: 609426,
			},
		},
	],
	rarity: "None",
}

export default card
