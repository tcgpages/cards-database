import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "デパートガール" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札の「ポケモンのどうぐ」を3枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676244,
				tcgplayer: 607670,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676244 },
		},
	],
	rarity: "Uncommon",
}

export default card
