import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クイタラン",
		'zh-tw': "熔蟻獸"
	},

	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ほのお",
			'zh-tw': "火焰"
		},

		damage: 20,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ベロベロバーナー",
			'zh-tw': "舔舔燃燒"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。",
			'zh-tw': "擲2次硬幣，選擇與正面出現的次數相同數量的對手的戰鬥寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 70,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "炎を ベロの ように 使う。 アイアントの 硬い 外骨格を じわじわと 溶かし いただくのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587774,
				tcgplayer: 595595,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [631]
}

export default card