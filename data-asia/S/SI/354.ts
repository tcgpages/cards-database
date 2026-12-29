import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒノヤコマ",
		'zh-tw': "火箭雀"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "でんこうせっか",
			'zh-tw': "電光一閃"
		},

		effect: {
			ja: "コインを1回投げオモテなら、20ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加20點傷害。"
		},

		damage: "20+",
		cost: ["Colorless"]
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
	regulationMark: "E",
	description: { ja: "飛びはじめた 直後の スピードは すべての とりポケモンの 中でも トップクラスの 速さ なのだ。" },
	evolveFrom: { ja: "ヤヤコマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588064,
				tcgplayer: 595951,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [662]
}

export default card