import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "メルメタル",
		'zh-tw': "美錄梅塔"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 160,
	types: ["Metal"],

	description: {
		ja: "鉄を 産み出す 力を 持つと 崇められていた。 ３０００年の 時を 経て なぜか 蘇った。",
		'zh-tw': "擁有產出鐵的力量，因而受到 人們的崇拜。不知為何，在經過 3000年的時間後甦醒過來。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 60,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "スイングスマッシュ",
			'zh-tw': "橫掃粉碎"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×90ダメージ追加。",
			'zh-tw': "擲2次硬幣，增加正面出現的次數×90點傷害。"
		},

		damage: "30+",
		cost: ["Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "F",
	evolveFrom: { ja: "メルタン" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576701 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [809]
}

export default card