import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "コモルー",
		'zh-tw': "甲殼龍"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: {
		ja: "洞窟の 奥深くに 棲む。 硬い カラの 中に 閉じこもり 空を 飛ぶ 日を 夢見ている。",
		'zh-tw': "棲息在洞窟深處。總是躲在堅硬的外殼裡，夢想著飛上天空的那一天。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ハードロール",
			'zh-tw': "堅硬捲筒"
		},

		effect: {
			ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。",
			'zh-tw': "擲1次硬幣若為正面，則在下個對手的回合，這隻寶可夢不會受到招式的傷害與效果的影響。"
		},

		damage: 50,
		cost: ["Fire", "Water"]
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "タツベイ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569456 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [372]
}

export default card