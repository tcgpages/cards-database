import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "リザード",
		'zh-tw': "火恐龍"
	},

	illustrator: "Shiburingaru",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: {
		ja: "燃える しっぽを 振りまわし するどい ツメで 相手を 切り裂く 荒々しい 性格。",
		'zh-tw': "揮動燃燒著火焰的尾巴，用鋒利的爪子撕裂對手。性情十分粗暴。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 30,
		cost: ["Fire", "Colorless"]
	}, {
		name: {
			ja: "かえんほうしゃ",
			'zh-tw': "噴射火焰"
		},

		effect: {
			ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的【火】能量，將其丟棄。"
		},

		damage: 100,
		cost: ["Fire", "Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	evolveFrom: { ja: "ヒトカゲ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576680 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [5]
}

export default card