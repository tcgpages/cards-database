import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Shoko Nakagawa",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "グラシデアの花が 咲く 季節 感謝の 心を 届けるために 飛び立つと 言われている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かんしゃのしるし" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を1枚引く。相手は、のぞむなら、山札を1枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジーフレア" },
			cost: ["Grass"],
			effect: { ja: "自分の手札にある基本エネルギーを2枚まで、自分のベンチポケモン1匹につける。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598302,
				cardmarket: 469684,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [492],
}

export default card
