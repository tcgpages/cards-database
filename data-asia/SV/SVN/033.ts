import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ゼイユ" },
	illustrator: "kantaro",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、先攻プレイヤーの最初の番でも使える。\n自分の手札をすべてトラッシュし、山札を5枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807575,
				tcgplayer: 676149,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
