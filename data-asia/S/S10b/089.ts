import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究（ウィロー博士）" },
	illustrator: "Yusuke Kozaki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576722 },
		},
	],
	regulationMark: "F",
	rarity: "Hyper rare",
}

export default card
