import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ハネッコ",
		'zh-tw': "毽子草"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: {
		ja: "風に 流されて 漂う。 野山に ハネッコが 集まり出すと 春が 訪れると 言われている。",
		'zh-tw': "會隨風飄送。據說當毽子草開始聚集在山野上，就代表春天快要到了。"
	},

	stage: "Basic",

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	attacks: [
		{
			name: {
				ja: "れんぞくスピン",
				'zh-tw': "連續旋轉",
			},
			damage: "20×",
			cost: ["Grass"],
			effect: {
				ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。",
				'zh-tw': "擲硬幣直到出現反面，造成正面出現的次數×20點傷害。",
			},
		},
	],
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569413 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [187]
}

export default card