import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ケンホロウ",
		'zh-tw': "高傲雉雞"
	},

	illustrator: "GIDORA",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: {
		ja: "高い 飛行能力を もち メスは 持久力に 優れる。 飛行スピードは オスが 勝る。",
		'zh-tw': "擁有高度的飛行能力。雌性擅於持久，雄性擅長速度。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "かぜおこし",
			'zh-tw': "起風"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ハリケーンウイング",
			'zh-tw': "颶風之翼"
		},

		effect: {
			ja: "コインを4回投げ、オモテの数×70ダメージ。",
			'zh-tw': "擲4次硬幣，造成正面出現的次數×70點傷害。"
		},

		damage: "70×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "F",
	evolveFrom: { ja: "ハトーボー" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576744 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [521]
}

export default card