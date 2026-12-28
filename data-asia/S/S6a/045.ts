import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "イエッサン",
		'zh-tw': "愛管侍"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: {
		ja: "感謝の 気持ちを 集めるため 人や ポケモンに よく つくす。 メスは 子守りを 得意とするよ。",
		'zh-tw': "為了收集感謝之情而為人和寶可夢貼心服務。雌性十分擅長帶孩子。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "なかまをよぶ",
			'zh-tw': "呼朋引伴"
		},

		effect: {
			ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多2張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "ハートサイン",
			'zh-tw': "愛心標誌"
		},

		damage: 80,
		cost: ["Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570508 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [876]
}

export default card