import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ズルズキン",
		'zh-tw': "頭巾混混"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 40,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "おどしとる",
			'zh-tw': "恐嚇掠奪"
		},

		effect: {
			ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。",
			'zh-tw': "在不看正面的情況下，選擇1張對手的手牌，將其丟棄。"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "とても 荒っぽい 性格だが 家族や 仲間や 縄張りは 大切にする ところがある。" },
	evolveFrom: { ja: "ズルッグ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587988,
				tcgplayer: 595856,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595857 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [560]
}

export default card