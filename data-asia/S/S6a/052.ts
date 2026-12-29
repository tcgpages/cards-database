import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ベロバー",
		'zh-tw': "搗蛋小妖"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "民家に 忍びこみ 盗みを 働き さらに 悔しがる 人の マイナスエネルギーも いただくのだ。",
		'zh-tw': "不但會溜進民宅偷盜，還會吸收人們悔恨時的負面能量。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "じゃれつく",
			'zh-tw': "嬉鬧"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加30點傷害。"
		},

		damage: "10+",
		cost: ["Darkness"]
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
			thirdParty: { tcgplayer: 570515 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [859]
}

export default card