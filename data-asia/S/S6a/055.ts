import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ニャース",
		'zh-tw': "喵喵"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: {
		ja: "額の 小判が 汚れないよう まめに 顔を 洗う。 ガラルの ニャースとは 仲が 悪い。",
		'zh-tw': "為了不弄髒額頭上的金幣，會常常洗臉。和伽勒爾的喵喵關係不好。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ネコにこばん",
			'zh-tw': "聚寶功"
		},

		effect: {
			ja: "自分の山札を1枚引く。",
			'zh-tw': "從自己的牌庫抽出1張卡。"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570518 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [52]
}

export default card