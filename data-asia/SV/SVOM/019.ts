import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "スパイクタウンジム" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札から「マリィのポケモン」を1枚選び、相手に見せて、手札に加えてよい。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812500,
				tcgplayer: 619272,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
