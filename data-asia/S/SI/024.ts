import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "イワパレス",
		'zh-tw': "岩殿居蟹"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "シザークロス",
			'zh-tw': "十字剪"
		},

		effect: {
			ja: "コインを1回投げオモテなら、60ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加60點傷害。"
		},

		damage: "30+",
		cost: ["Grass", "Colorless"]
	}, {
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 130,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "太い ツメが 最大の 武器。 ドサイドンの プロテクターにさえ ひびを 入れるほど 硬いぞ。" },
	evolveFrom: { ja: "イシズマイ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587734,
				tcgplayer: 595549,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [558]
}

export default card