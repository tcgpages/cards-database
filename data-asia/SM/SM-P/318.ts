import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "カツラのクイズショー" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札からポケモンを1枚選び、そのポケモンが持っているワザの名前を相手に伝えてから、ウラにして置く。相手はそのポケモンの名前を答える。ウラにしたポケモンをオモテにして、正解なら、相手は山札を4枚引く。不正解なら、自分は山札を4枚引く。その後、置いたカードを自分の手札にもどす。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598395,
				cardmarket: 470149,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
