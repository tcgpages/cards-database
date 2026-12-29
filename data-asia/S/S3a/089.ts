import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "おとなのおねえさん" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、先攻プレイヤーの最初の番でも使える。\n自分の山札を2枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571916 },
		},
	],
	regulationMark: "D",
	rarity: "Hyper rare",
}

export default card
