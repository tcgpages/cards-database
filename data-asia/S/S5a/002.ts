import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "コクーン",
		'zh-tw': "鐵殼蛹",
		th: "โคคูน"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "天敵に 見つからないように 葉っぱの 裏や 枝の すきまに 隠れて 進化の ときを 待つ。",
		'zh-tw': "為了不被天敵發現，會躲在葉子背面或樹枝的間隙中，等待進化的時刻到來。",
		th: "จะคอยหลบซ่อนตัวตามซอกกิ่งไม้หรือหลังใบไม้เพื่อไม่ให้ศัตรูทางธรรมชาติเห็น และรอเวลาที่จะวิวัฒนาการ"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "かたまる",
			'zh-tw': "凝固",
			th: "ทำให้แข็ง"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-40」點。",
			th: "ในเทิร์นถัดไปของฝ่ายตรงข้าม แดเมจจากท่าต่อสู้ที่โปเกมอนนี้ได้รับจะถูก [-40]"
		},

		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "ビードル" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570367 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [14]
}

export default card