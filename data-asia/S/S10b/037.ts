import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ヨーギラス",
		'zh-tw': "幼基拉斯"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: {
		ja: "地底 奥深くで 生まれる。 まわりの 土を たいらげると 地上に 現われ サナギになる。",
		'zh-tw': "誕生於地底深處。把周圍的泥土都吃光後，就會出現在地上變成蛹。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "いわくだき",
			'zh-tw': "碎岩"
		},

		effect: {
			ja: "コインを1回投げオモテなら、10ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加10點傷害。"
		},

		damage: "10+",
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576696 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [246]
}

export default card