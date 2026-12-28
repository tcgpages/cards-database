import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カリンの信念",
		'zh-tw': "梨花的信念"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		ja: "この番、自分の「いちげき」のポケモンが使うワザの、相手のバトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+20」される。",
		'zh-tw': "在這個回合，自己的「一擊」寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害，依對手已經獲得的獎賞卡每1張「+20」點。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 588099 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card