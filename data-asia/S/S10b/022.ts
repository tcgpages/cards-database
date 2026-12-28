import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ギャラドス",
		'zh-tw': "暴鯉龍"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],

	description: {
		ja: "非常に 狂暴な 性格。 口から出す 破壊光線は すべてのものを 焼きつくす。",
		'zh-tw': "性情非常凶暴。從嘴裡發出的破壞光線能夠將一切燃燒殆盡。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "あばれまくる",
			'zh-tw': "亂暴"
		},

		effect: {
			ja: "ウラが出るまでコインを投げ、オモテの数×2枚ぶん、相手の山札を上からトラッシュする。",
			'zh-tw': "擲硬幣直到出現反面，將對手的牌庫上方與正面出現的次數×2張相同數量的卡丟棄。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ワイルドスプラッシュ",
			'zh-tw': "瘋狂飛濺"
		},

		effect: {
			ja: "自分の山札を上から5枚トラッシュする。",
			'zh-tw': "將自己的牌庫上方5張卡丟棄。"
		},

		damage: 230,
		cost: ["Water", "Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	evolveFrom: { ja: "コイキング" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576693 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [130]
}

export default card