import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "マコモのお手伝い" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×2枚ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567963 },
		},
	],
	rarity: "None",
}

export default card
