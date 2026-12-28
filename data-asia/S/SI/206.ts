import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ディグダ",
		'zh-tw': "地鼠"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: {
		ja: "地中の 浅いところを 移動。 掘り進んだあとは 地面が 盛り上がっているので すぐわかる。",
		'zh-tw': "在地下較淺的地方移動。 被牠挖掘過的地面會鼓起來， 所以非常容易發現。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "あなをほる",
			'zh-tw': "挖洞"
		},

		effect: {
			ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。",
			'zh-tw': "擲1次硬幣若為正面，則在下個對手的回合，這隻寶可夢不會受到招式的傷害與效果的影響。"
		},

		damage: 10,
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587916,
				tcgplayer: 595769,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [50]
}

export default card