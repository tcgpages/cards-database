import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヨーテリー",
		'zh-tw': "小約克",
		th: "โยเทอรี"
	},

	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "賢く トレーナーの いうことを 素直に 聞くので 初心者でも 育てやすいと 人気の ポケモン。",
		'zh-tw': "聰明的牠會忠實地聽從訓練家的吩咐，所以即使是新手也很容易培育。是很受歡迎的寶可夢。",
		th: "เป็นโปเกมอนยอดนิยมเนื่องจากฉลาดและฟังคำสั่งของโปเกมอนเทรนเนอร์เป็นอย่างดี ต่อให้เป็นมือใหม่ก็เลี้ยงดูได้ง่าย"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "みちびく",
			'zh-tw': "引路",
			th: "นำทาง"
		},

		effect: {
			ja: "自分の山札からサポートを1枚選び、相手に見せて、手札に加える。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張支援者卡，在給對手看過後加入手牌。並且重洗牌庫。",
			th: "เลือกการ์ดซัพพอร์ต 1 ใบจากสำรับการ์ดฝ่ายเรา ให้ฝ่ายตรงข้ามดู นำขึ้นมือ แล้วสับสำรับการ์ด"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊",
			th: "พุ่งเข้าชน"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570423 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [506]
}

export default card