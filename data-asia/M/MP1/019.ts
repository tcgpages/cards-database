import { Card } from "../../../interfaces"
import Set from "../MP1"

const card: Card = {
	set: Set,
	name: { ja: "インフルエンサーの紹介" },
	illustrator: "Shimaris Yukichi",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "好きなポケモンを相手に紹介しながら、自分の山札を3枚引く。相手は、好きな気持ちが伝わったなら、「いいね！」と言ってもよい。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 677316 },
		},
	],
	regulationMark: "J",
	rarity: "None",
}

export default card
