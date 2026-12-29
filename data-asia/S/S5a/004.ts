import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヘラクロス",
		'zh-tw': "赫拉克羅斯",
		th: "เฮราครอส"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: {
		ja: "甘いミツを 求め 森の 中を 探しまわる。 怪力は 自慢だが 飛ぶのは あまり 得意では ない。",
		'zh-tw': "會在森林中四處尋找甜甜蜜。雖然以擁有一身怪力為傲，但卻不是很擅長飛行。",
		th: "เที่ยวหาน้ำผึ้งอันหอมหวานทั่วป่า มีความมั่นใจในพละกำลังอันมหาศาลแต่ไม่ถนัดเรื่องบินสักเท่าไหร่"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つのでつく",
			'zh-tw': "角撞",
			th: "เขาขวิด"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "いっぽんなげ",
			'zh-tw': "一力上投",
			th: "จับทุ่ม"
		},

		effect: {
			ja: "コインを2回投げ、すべてオモテなら、160ダメージ追加。",
			'zh-tw': "擲2次硬幣，若全部為正面，則增加160點傷害。",
			th: "ทอยเหรียญ 2 ครั้ง ถ้าออกหัวทั้งหมด การโจมตีนี้จะเพิ่มแดเมจอีก 160"
		},

		damage: "40+",
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570369 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [214]
}

export default card