import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヤドキングV",
		'zh-tw': "伽勒爾 呆呆王V",
		th: "กาลาร์ ยาโดคิงV"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 220,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ちょうごう",
			'zh-tw': "調合",
			th: "ผสม"
		},

		effect: {
			ja: "自分の手札を1枚トラッシュする。その後、自分の山札を3枚引く。",
			'zh-tw': "將自己的1張手牌丟棄。然後，從自己的牌庫抽出3張卡。",
			th: "ทิ้งการ์ดบนมือฝ่ายเรา 1 ใบที่ตำแหน่งทิ้งการ์ด หลังจากนั้น จั่วการ์ด 3 ใบจากสำรับการ์ดฝ่ายเรา"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "はめつのひとこと",
			'zh-tw': "破滅一言",
			th: "คำพูดแห่งการทำลายล้าง"
		},

		effect: {
			ja: "次の相手の番の終わりに、このワザを受けたポケモンはきぜつする。",
			'zh-tw': "在下個對手的回合結束時，受到這個招式的寶可夢會【氣絕】。",
			th: "เมื่อจบเทิร์นถัดไปของฝ่ายตรงข้าม โปเกมอนที่ได้รับท่าต่อสู้นี้จะ [หมดสภาพ]"
		},

		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570411 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [199]
}

export default card