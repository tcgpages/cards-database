import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ムーランド",
		'zh-tw': "長毛狗",
		th: "มูแลนด์"
	},

	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],

	description: {
		ja: "長く 厚手の 体毛を もつ。 昔は 寒い 地方では 一家に １匹 ムーランドを 飼っていた。",
		'zh-tw': "有著又長又厚的體毛。過去在寒冷的地方，每戶人家都會養１隻長毛狗。",
		th: "มีขนที่ยาวหนา ในอดีตพื้นที่หนาวเย็นจะเลี้ยงมูแลนด์ไว้บ้านละ 1 ตัว"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "いかくのキバ",
			'zh-tw': "威嚇之牙",
			th: "เขี้ยวข่มขวัญ"
		},

		effect: {
			ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンが使うワザのダメージは、すべて「-30」される。",
			'zh-tw': "只要這隻寶可夢在戰鬥場上，對手的戰鬥寶可夢使用招式的傷害，全部「-30」點。",
			th: "ตราบใดที่โปเกมอนนี้ยังอยู่บนตำแหน่งต่อสู้ แดเมจของท่าต่อสู้ที่โปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามใช้ ทั้งหมดจะถูก [-30]"
		}
	}],

	attacks: [{
		name: {
			ja: "はねとばす",
			'zh-tw': "擊飛",
			th: "ตบกระเด็น"
		},

		effect: {
			ja: "コインを1回投げオモテなら、100ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加100點傷害。",
			th: "ทอยเหรียญ 1 ครั้ง ถ้าออกหัว การโจมตีนี้จะเพิ่มแดเมจอีก 100"
		},

		damage: "120+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "ハーデリア" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570425 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [508]
}

export default card