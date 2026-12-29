import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ケロマツ",
		'zh-tw': "呱呱泡蛙"
	},

	illustrator: "Atsuya Uki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: {
		ja: "繊細な 泡で 体を 包み 肌を 守る。のんきに 見せかけて 抜け目なく 周囲を うかがう。",
		'zh-tw': "以細膩的泡泡包住身體，保護皮膚。裝出一副悠閒的樣子， 但其實精明地打量著四周。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "はねてみる",
			'zh-tw': "躍起探看"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 30,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721039,
				tcgplayer: 588906,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [656]
}

export default card