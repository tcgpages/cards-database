import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カリキリ",
		'zh-tw': "偽螳草"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "れんぞくスラッシュ",
			'zh-tw': "連續斬"
		},

		effect: {
			ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。",
			'zh-tw': "擲硬幣直到出現反面，造成正面出現的次數×20點傷害。"
		},

		damage: "20×",
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "お日様の 光が 大好き。 しっかり 日光浴を することで 色鮮やかに 育っていくのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587742,
				tcgplayer: 595558,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [753]
}

export default card