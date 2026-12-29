import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ファーストチケット" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、対戦準備のジャンケンで先攻と後攻の順番を決めるとき、1枚だけ使える。\nあなたの先攻で対戦をスタートする。\n相手も「ファーストチケット」を使った場合、ジャンケンで先攻と後攻の順番を決める。",
	},

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569206,
				tcgplayer: 602838,
			},
		},
	],
	rarity: "None",
}

export default card
