import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "サメハダー",
		'zh-tw': "巨牙鯊",
		th: "ซาเมฮาเดอร์"
	},

	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "おしりの 穴から 飲み込んだ 海水を 噴き出し 泳ぐ。 血の 匂いには とても 敏感。",
		'zh-tw': "會將吞下的海水從臀部的孔中噴出，藉此來游動。對血的氣味非常敏感。",
		th: "ว่ายน้ำด้วยการพ่นน้ำทะเลที่กลืนเข้าไปออกมาทางก้น มีความรู้สึกไวต่อกลิ่นเลือด"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ちょうはつ",
			'zh-tw': "挑釁",
			th: "ยั่วยุ"
		},

		effect: {
			ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。",
			'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。",
			th: "เลือกโปเกมอนบนเบนช์ฝ่ายตรงข้าม 1 ตัว แล้วสลับกับโปเกมอนบนตำแหน่งต่อสู้"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ジェットバイト",
			'zh-tw': "噴射啃咬",
			th: "เจ็ตไบต์"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。",
			th: "ในเทิร์นถัดไปของฝ่ายเรา โปเกมอนนี้จะใช้ท่าต่อสู้ไม่ได้"
		},

		damage: 120,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "キバニア" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570380 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [319]
}

export default card