import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "格闘道場" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいの基本闘エネルギーがついているポケモン（「ウルトラビースト」をのぞく）が使うワザの、相手のバトルポケモンへのダメージは「＋10」され、自分のサイドの残り枚数が、相手より多いなら「＋40」になる。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524955,
				tcgplayer: 596106,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
