import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ラプラス",
		'zh-tw': "拉普拉斯"
	},

	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "賢く 心優しい ポケモン。 きれいな 歌声を 響かせながら 海の上を 泳いで いく。",
		'zh-tw': "頭腦聰慧，心地善良的寶可夢。會一邊以優美的聲音歌唱，一邊暢游在大海之上。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "れいとうビーム",
			'zh-tw': "冰凍光束"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。"
		},

		damage: 20,
		cost: ["Water"]
	}, {
		name: {
			ja: "なみのり",
			'zh-tw': "衝浪"
		},

		damage: 110,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576695 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [131]
}

export default card