import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "グラードンソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「ゲンシグラードンEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 562789 },
		},
	],
	rarity: "None",
}

export default card
