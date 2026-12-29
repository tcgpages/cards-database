import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ペルシアン",
		'zh-tw': "貓老大"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ネコにこばん",
			'zh-tw': "聚寶功"
		},

		effect: {
			ja: "自分の山札を1枚引く。",
			'zh-tw': "從自己的牌庫抽出1張卡。"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "かみつく",
			'zh-tw': "咬住"
		},

		damage: 70,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "優雅で 上品な 身のこなし。 野蛮な ニャイキングとは そりが あわず お互いを 見下している。" },
	evolveFrom: { ja: "ニャース" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588041,
				tcgplayer: 595922,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [53]
}

export default card