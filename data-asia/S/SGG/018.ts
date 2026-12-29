import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "あくの塔" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の手札から「いちげき」のカードを1枚トラッシュするなら、自分の山札を2枚引いてよい。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564255,
				tcgplayer: 593929,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
